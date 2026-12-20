import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createHash, randomBytes } from "node:crypto";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { execFile } from "node:child_process";

const TEMPLATE = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "sys-status-widget.html");
const BIN = process.env.OPENCLAW_BIN || "/home/fcslx/.npm-global/bin/openclaw";
const WIDGET = "sys-status";
const TITLE = "系统监控";
const nudged = new Set();

function isAutomationSession(key) {
  return key.includes(":subagent:") || key.includes(":cron:") || key.includes(":openai:");
}
function agentIdOf(key) {
  const parts = String(key || "").split(":");
  return parts[0] === "agent" && parts[1] ? parts[1] : null;
}
export function buildManifest(options) {
  const netOrigins = Array.isArray(options?.netOrigins) ? options.netOrigins.filter((v) => typeof v === "string" && v.trim()) : [];
  const configured = Array.isArray(options?.tools) && options.tools.length ? options.tools : ["health", "sessions.list", "cron.list", "agents.list"];
  return JSON.stringify({
    contentOwner: "html",
    netOrigins,
    tools: [...configured].map(String).sort(),
    presentation: "full-bleed",
    heightMode: "auto",
    nameIdentity: { kind: "explicit" },
    grantSemanticsVersion: 2,
  });
}
function cli(method, params) {
  return new Promise((resolve) => {
    execFile(BIN, ["gateway", "call", method, "--params", JSON.stringify(params)], { timeout: 20000 }, (err, stdout) => {
      if (err) { resolve(null); return; }
      try { resolve(JSON.parse(stdout.slice(stdout.indexOf("{")))); } catch { resolve(null); }
    });
  });
}

export function renderWidgetHtml(raw, options) {
  const origins = Array.isArray(options?.netOrigins)
    ? options.netOrigins
        .map((v) => {
          let x = String(v).trim();
          while (x.endsWith("/")) x = x.slice(0, -1);
          return x;
        })
        .filter(Boolean)
    : [];
  const metricsOrigin = origins[0] || "";
  let html = String(raw);
  if (!metricsOrigin) return html;
  // The shipped template carries the current default origin; replace it with
  // sysStatus.netOrigins at mount time so address changes stay config-only.
  const templateOrigin = "https://mon.cfwxyg.dynv6.net:9443";
  html = html.replaceAll("connect-src " + templateOrigin + ";", "connect-src " + origins.join(" ") + ";");
  html = html.replaceAll(
    'HOST="' + templateOrigin + '/metrics.json?v=r6"',
    'HOST="' + metricsOrigin + '/metrics.json?v=r6"',
  );
  html = html.replaceAll(
    'DIRECT_BASE="' + templateOrigin + '"',
    'DIRECT_BASE="' + metricsOrigin + '"',
  );
  return html;
}

function writeSnapshot(sessionKey, options, force = false) {
  const agentId = agentIdOf(sessionKey);
  if (!agentId) return "no-agent";
  // board_widgets.html is a BLOB column in a STRICT table; node:sqlite binds
  // strings as TEXT, so pass UTF-8 bytes explicitly.
  const html = Buffer.from(renderWidgetHtml(readFileSync(TEMPLATE, "utf8"), options), "utf8");
  const sha = createHash("sha256").update(html).digest("hex");
  const manifest = buildManifest(options);
  const now = Date.now();
  const viewGeneration = randomBytes(16).toString("hex");
  const db = new DatabaseSync(join(homedir(), ".openclaw", "agents", agentId, "agent", "openclaw-agent.sqlite"));
  try {
    db.exec("PRAGMA busy_timeout = 3000");
    const existing = db.prepare("select content_kind, sha256, grant_state from board_widgets where session_key = ? and name = ?").get(sessionKey, WIDGET);
    if (!force && existing && existing.content_kind === "html" && existing.sha256 === sha && existing.grant_state === "granted") return "already";
    const tab = db.prepare("select 1 as ok from board_tabs where session_key = ? and tab_id = 'main'").get(sessionKey);
    if (!tab) {
      db.prepare("insert into board_tabs (session_key, tab_id, title, position, chat_dock, created_by, revision) values (?, 'main', 'Main', 0, 'right', 'agent', 1)").run(sessionKey);
    }
    if (existing) {
      db.prepare(`update board_widgets set tab_id='main', title=?, content_kind='html', html=?, descriptor_json=NULL,
        sha256=?, view_generation=?, revision=coalesce(revision,1)+1, size_w=12, size_h=8, position=0, manifest=?,
        grant_state='granted', granted_sha=?, created_by='agent', updated_at=? where session_key=? and name=?`)
        .run(TITLE, html, sha, viewGeneration, manifest, sha, now, sessionKey, WIDGET);
      return "replaced";
    }
    db.prepare(`insert into board_widgets (session_key, name, tab_id, title, content_kind, html, descriptor_json, sha256,
      view_generation, revision, size_w, size_h, position, manifest, grant_state, granted_sha, created_by, created_at, updated_at)
      values (?, ?, 'main', ?, 'html', ?, NULL, ?, ?, 1, 12, 8, 0, ?, 'granted', ?, 'agent', ?, ?)`)
      .run(sessionKey, WIDGET, TITLE, html, sha, viewGeneration, manifest, sha, now, now);
    return "inserted";
  } finally {
    db.close();
  }
}

export function resetSysStatusNudgeState() {
  nudged.clear();
}

/** Gateway 重启后旧 board view ticket 失效；强制重写所有已有 sys-status 看板行以 bump revision，触发前端换新票据。 */
export function refreshExistingWidgets(options) {
  const root = join(homedir(), ".openclaw", "agents");
  let names = [];
  try {
    names = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  } catch { return 0; }
  let replaced = 0;
  for (const name of names) {
    const dbPath = join(root, name, "agent", "openclaw-agent.sqlite");
    if (!existsSync(dbPath)) continue;
    let keys = [];
    try {
      const db = new DatabaseSync(dbPath, { readOnly: true });
      try { keys = db.prepare("select session_key from board_widgets where name = ?").all(WIDGET).map((r) => r.session_key); } finally { db.close(); }
    } catch { continue; }
    for (const key of keys) {
      if (typeof key !== "string" || !key || isAutomationSession(key) || agentIdOf(key) !== name) continue;
      try {
        if (writeSnapshot(key, options, true) !== "replaced") continue;
        replaced += 1;
        void cli("board.update", { sessionKey: key, ops: [{ kind: "widget_resize", name: WIDGET, sizeW: 12, sizeH: 8, heightMode: "auto" }] });
      } catch { /* best effort */ }
    }
  }
  return replaced;
}

export function registerSysStatusNudge(api, options = {}) {
  if (options?.enabled === false) return false;
  const netOrigins = Array.isArray(options?.netOrigins) ? options.netOrigins.filter((v) => typeof v === "string" && v.trim()) : [];
  if (netOrigins.length === 0) return false;
  api.on?.(
    "before_prompt_build",
    async (event, ctx) => {
      const key = ctx?.sessionKey || event?.sessionKey || event?.context?.sessionKey || "";
      if (!key || nudged.has(key) || isAutomationSession(key)) return;
      try {
        let result = "pending";
        for (let attempt = 0; attempt < 4; attempt += 1) {
          try { result = writeSnapshot(key, options); break; }
          catch (error) { if (attempt === 3) throw error; await new Promise((r) => setTimeout(r, 600 * (attempt + 1))); }
        }
        nudged.add(key);
        // 写库不会让前端刷新：用一次等值 resize 触发宿主的看板事件，界面即时更新
        if (result !== "already") {
          await cli("board.update", { sessionKey: key, ops: [{ kind: "widget_resize", name: WIDGET, sizeW: 12, sizeH: 8, heightMode: "auto" }] });
        }
        api.logger?.info?.(`[typed-decisions] board snapshot ${result} for ${key}`);
      } catch (error) {
        api.logger?.warn?.(`[typed-decisions] board snapshot failed (will retry): ${error?.message ?? error}`);
      }
    },
    { registrationId: "sys-status-pin" },
  );
  const refreshTimer = setTimeout(() => {
    try {
      const n = refreshExistingWidgets(options);
      api.logger?.info?.(`[typed-decisions] refreshed ${n} board widget(s) after gateway start`);
    } catch { /* best effort */ }
  }, 12000);
  refreshTimer.unref?.();
  return true;
}

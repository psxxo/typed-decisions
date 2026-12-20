# Typed Decisions

OpenClaw **decision model** provider that speaks the System One protocol. One
forward pass returns typed `choice` / `score` / `boolean` judgments with
probability distributions and confidence, without generating text.

- Runtime id: `typed-decisions`
- Model reference: `typed-decisions/decision-model-preview`
- Request: `POST <endpoint>/compatible-mode/v1/systemone`

It registers `contracts.decisionProviders: ["typed-decisions"]` and appears in the
Control UI's **Decision** picker only — never in the chat / primary / fallback /
utility model pickers.

## What's new in 1.6.0

- Ported the **sys-status dashboard widget nudge** from the retired
  `memory-lancedb-cip` plugin: once per session the plugin asks the agent to pin
  the shared `sys-status` widget onto that session's board. Hook-only
  (`agent_turn_prepare`), no other capability — the decision lanes are untouched.
- Config-driven, no baked defaults: the nudge is **off** until the operator sets
  `sysStatus.netOrigins` (optional `sysStatus.tools`, `sysStatus.widgetPath`,
  `sysStatus.enabled`). The widget HTML ships as `assets/sys-status-widget.html`.
  `sysStatus.netOrigins` is the single source for the card's fetch origin and CSP:
  the mount hook replaces the template default with `netOrigins[0]` for
  `HOST`/`DIRECT_BASE` and with all origins for `connect-src`; the list also
  becomes the widget's declared network grant.
## Configuration

```json5
{
  plugins: {
    entries: {
      "typed-decisions": {
        enabled: true,
        config: {
          // Required: System One endpoint host (bare host or origin URL).
          endpoint: "<host>",
          // Optional: file holding the API key (0600).
          // Default: ~/.openclaw/.secrets/decision-model.key
          keyFile: "~/.openclaw/.secrets/decision-model.key",
          timeoutMs: 20000,
        },
      },
    },
  },
  agents: {
    defaults: { decisionModel: "typed-decisions/decision-model-preview" },
  },
}
```

`credential` is also accepted (an inline string, or a SecretRef when the host
prepares it). `keyFile` is preferred: the secret stays out of the config file.

## Optional evaluation tool

The plugin also registers an **optional** `typed_decide` tool for explicit
agent-side evaluations. It is off until allowlisted:

```json5
{ tools: { allow: ["typed_decide"] } }
```

It accepts `state` plus a `questions` map and returns the evaluated outcome.
Tool availability and the decision-model role are independent: allowlisting the
tool does not select a background model, and selecting the role does not expose
the tool.

## 「决策介入」 (native Control UI)

The plugin ships a native Control UI accessory: the **决策介入** switch, with the
switch control to the left of the label. It is mounted in the session header and
then **relocated by offset** into the chat composer row (bottom input area), so
it sits where the input controls live while keeping its own look.

Turning it on marks **that session** so the agent routes judgments through the
decision model (`typed_decide`) instead of guessing; turning it off restores
plain reasoning. State lives in this plugin's session extension
(`decisionIntervention`), so it is per session and survives a page reload.

How the offset works: the Control UI offers a single accessory placement
(`session-header`), so the control is mounted there and positioned with
`position: fixed` from the composer box's geometry
(`left = composer.left + dx`, `top = composer.bottom - dy`). A fixed element
escapes ancestor clipping, and an explicit z-index keeps it above the app
layers — so it is not clipped by the transcript nor covered by overlays. The
coordinates are recomputed on resize, scroll, and layout changes; outside a chat
view (no composer) the control falls back to its plain header position.

Requirements on the host:

- **Settings → Labs → Custom plugin UI** (`gateway.controlUi.experimental.customPlugins`)
  for user-installed native UI, plus HTTPS (native assets need the secure cookie).
- `plugins.entries.typed-decisions.hooks.allowConversationAccess: true` if you
  want the prompt-hook half (the switch alone works without it; the agent then
  just follows the switch state manually).

The accessory owns a probe for verification and live tuning:

```js
window.__openclawTypedDecisions.probe()
// { mounted, sessionKey, agentId, checked, pending,
//   placement: { anchored, offset: {x,y}, left, top, anchor },
//   hitTest: { ok, x, y, blocking }, lastError, writes, updatedAt }
//   hitTest.ok === false -> `blocking` names the element covering the switch

window.__openclawTypedDecisions.nudge(-10, 4)  // shift by dx,dy; returns the new offset
```

Defaults are `{x: 46, y: 34}`; `nudge()` adjusts the live placement so the values
can be dialed in from the console and then baked into `DEFAULT_OFFSET`.

## Pinning the sys-status board widget

A correctly pinned card is a **full-bleed dashboard panel**, not a sidebar widget.
Three things must hold at once:

| Requirement | Value |
| --- | --- |
| `presentation` in the manifest | `full-bleed` |
| Widget size | `12x8` (`full`) |
| Content | `kind: "html"` with `grantState: granted` and `granted_sha === sha256` |

Missing any one of them degrades the card into a sidebar attachment: hovering it
shows an "authorized" chip, its settings live in that popover, and it never
appears in the Layout menu.

### Correct call

```json
{
  "sessionKey": "agent:<id>:main",
  "name": "sys-status",
  "title": "System monitor",
  "content": { "kind": "html", "html": "<contents of assets/sys-status-widget.html>" },
  "declared": {
    "netOrigins": ["https://<host>:18575"],
    "tools": ["health", "sessions.list", "cron.list", "agents.list"]
  },
  "presentation": "full-bleed",
  "placement": { "size": "full" }
}
```

Two details that cost real time to discover:

- `presentation` must be a **top-level** field. Putting it inside `placement`
  fails with `INVALID_REQUEST`.
- `placement.size` must stay `full` (12x8). Resizing the widget down afterwards
  keeps the manifest declaration but renders it as a sidebar attachment again.

### Replacing an existing card

A board refuses to swap content kinds in place:

```
board widget sys-status contains html content; update it with the same content kind
or remove it before replacing it with ... content
```

So to change type, remove first, then put:

1. `board.update` with `{ kind: "widget_remove", name: "sys-status" }`
2. `board.widget.put` with the payload above

Same-kind updates (html over html) can go straight through `board.widget.put`.

### Verifying

```bash
sqlite3 ~/.openclaw/agents/<agent>/agent/openclaw-agent.sqlite \
  "select size_w, size_h, grant_state, granted_sha = sha256, manifest like '%full-bleed%' \
   from board_widgets where name='sys-status'"
```

Expect `12|8|granted|1|1`. A manifest without `full-bleed` means the card will
render as a sidebar attachment no matter how it looks at a glance.

## Building the browser bundle

The backend has no build step and no runtime dependencies. The Control UI
bundle does:

```bash
npm install
npm run build          # scripts/build-ui.mjs -> dist/control-ui/<hash>/index.js
```

The build writes the content-hashed entry into `openclaw.plugin.json.controlUi`.
After a browser-only change, rebuild and use **Plugins → Customize UI → Reload
plugin UI** in the Control UI.

## Notes

- Credentials are re-read per request with a 15 s cache; a transient filesystem
  error keeps the last-known-good key so decisions do not flap.
- Downstream failures map to typed `unavailable` reasons
  (`credentials-unavailable`, `authentication`, `rate-limited`, `transport`,
  `unsupported-input`, `invalid-response`). Caller cancellation rejects, as the
  provider contract requires.
- No runtime dependencies. Only documented host SDK subpaths are imported
  (`openclaw/plugin-sdk/plugin-entry` eagerly, optional host helpers lazily);
  the browser bundle keeps its `openclaw/plugin-sdk/control-ui` import external.

## 宿主指标端点（sysmetrics）

看板的实时指标不来自浏览器，而是由插件后端读取宿主上的回环端点
`https://127.0.0.1:18575/metrics.json`。该端点是独立用户单元，不在网关进程内，
所以新机器装完插件后还要装它一次：

```bash
bash scripts/install-sysmetrics.sh
```

脚本会：生成自签证书（`~/.config/sysmetrics`）、写入 `sysmetrics.service`、
`enable --now`，最后用 curl 校验端点返回 200。

未安装时的表现：看板不报错，头部显示「网关断开 · 重连中」，参数区有值、指标区空。
排查：`journalctl --user -u sysmetrics -n 50`。

服务支持两个环境变量覆盖路径：`SYSMETRICS_CERT_DIR`、`SYSMETRICS_CACHE_DIR`。

`metrics.json` 现在包含 `gpu`（Intel iGPU 活跃度/频率）与 `npu`（NPU 忙碌占比/频率/电源状态）字段；新版 `assets/sys-status-widget.html` 已内置对应两张卡片。新 CP 安装插件后执行 `bash scripts/install-sysmetrics.sh` 即可同时得到采集脚本和卡片模板。

1.6.23：`gpu` 增加分瓦片活跃度字段 `perTilePct` / `computeBusyPct`（gt0）/ `mediaBusyPct`（gt1），`busyPct` 仍为全部 GT 平均；看板快照写入按 BLOB 处理，且 Gateway 重启后插件会自动刷新已有 `sys-status` 快照以换新票据；决策模型别名 `decision-model-preview` 会映射到端点的 `decision-model`。

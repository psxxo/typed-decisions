# Changelog

## 1.6.26 (2026-12-24)

- Observe own pane visibility attributes so the switch re-anchors as soon as a cached pane is revealed; shorten the admission-miss cache to 400ms.

## 1.6.25 (2026-12-24)

- Fix placement when a permission chip (Full access etc.) sits lower than the textarea band: widen the composer-row vertical range to the shell bottom so the admission anchor is found.

## 1.6.24 (2026-12-24)

- Fix placement of the decision switch when multiple dashboard panes exist: prefer the active/visible chat pane and invalidate cached admission when the pane changes.

## 1.6.23 (2026-12-20)

Dashboard refresh fixes, correct decision model id, and per-tile GPU metrics.

- `index.js`: map the host's `decision-model-preview` model alias to the System One endpoint's `decision-model` id (and use it as the default), fixing `unavailable: transport` caused by HTTP 404 `model_not_found`.
- `src/sys-status-nudge.js`: write `board_widgets.html` as a UTF-8 BLOB so the STRICT table accepts the snapshot, and force-refresh every existing `sys-status` board snapshot once after Gateway startup (bump revision + `board.update`) so stale board view tickets are replaced without a manual page refresh.
- `sysmetrics/sysmetrics.mjs`: sample per-GPU-tile RC6 residency and expose `perTilePct`, `computeBusyPct` (gt0) and `mediaBusyPct` (gt1) alongside the all-tile average `busyPct`.

## 1.6.22 (2026-12-18)

sys-status dashboard now includes GPU and NPU tiles.

- `assets/sys-status-widget.html`: adds GPU (Intel iGPU) and NPU live tiles, sparklines, tooltips, and `applyMetrics` handling; regenerated `src/generated-sys-status-html.ts` and the Control UI bundle.
- `sysmetrics/sysmetrics.mjs`: samples GPU activity from `gt/*/rc6_residency_ms` plus frequency, and NPU busy percentage from `npu_busy_time_us` plus frequency/power state; fields are exported as `gpu` and `npu` in `metrics.json`.
- Fresh CP installs get the updated template and sampler from the plugin package; run `bash scripts/install-sysmetrics.sh` after installing the plugin.

## 1.6.21 (2026-12-16)

sys-status widget links are now configuration-driven.

- The widget template keeps a current default origin, and the mount hook rewrites CSP `connect-src`, `HOST`, and `DIRECT_BASE` from `sysStatus.netOrigins` (`netOrigins[0]` for `HOST`/`DIRECT_BASE`, all origins for CSP) before writing the board snapshot.
- The template stays valid for older runtime code during a rolling reload; the new hook makes address changes config-only.
- Changing the dashboard metrics origin now only requires updating `sysStatus.netOrigins`; changing the sandbox origin still uses `mcp.apps.sandboxOrigin`.
- The generated Control UI module keeps a build-time default origin for its static fallback; the board widget path is fully runtime-configurable.

## 1.6.20 (2026-12-14)

sys-status widget data origin moved to the public IPv6 domain.

- `assets/sys-status-widget.html`: CSP `connect-src`, `HOST`, and `DIRECT_BASE` now use `https://mon.cfwxyg.dynv6.net` instead of the retired Tailscale host.
- Operator config: `sysStatus.netOrigins` set to the same origin; `mcp.apps.sandboxOrigin` points at `https://app.cfwxyg.dynv6.net`.
- No change to sysmetrics/sandbox-proxy services, ports, or the plugin's decision lanes.

## 1.6.19 (2026-11-17)

Archived sessions really lose their board: cleanup goes through the gateway board RPC instead of deleting SQLite rows.

- The 1.6.18 hook deleted `board_widgets`/`board_tabs` rows directly. That bypasses the gateway board store, so the session's `hasBoard` projection stayed true and `/dashboards` kept listing the archived thread (verified 2026-11-17: rows gone, `sessions.list {archived:"all",hasBoard:true}` still returned it).
- Cleanup now calls `board.get`, removes every widget with `board.update` `widget_remove`, deletes every tab with `tab_delete`, and re-reads `board.get` to log what is left.
- The same code ships in `src/board-archive-hook.js` (registered in-plugin) and in the packaged `hooks/board-archive-unpin/handler.js`.

## 1.6.18 (2026-11-16)

Fresh installs now get a working board path end to end.

- Mount writes the bundled snapshot (66,813 bytes, sha256 0494d32a892e) with grant_state granted and the canonical manifest, then fires one equal-value widget_resize so the Control UI repaints without a manual refresh.
- The archive hook is registered inside the plugin via api.registerHook with the session:patch event, so installing the plugin is enough to clear a session board on archive.
- Host-side board.widget.put was rejected as a path: it returns grant_state none for html content and materialises a different payload (84,503 bytes), which renders every board blank.
- INSTALL.md documents the required sysStatus.netOrigins data origin.

## 1.6.17 (2026-11-16)

Auto-mounted boards now use the plugin's own snapshot template instead of a plugin-rendered widget.

- The nudge wrote a plugin widget, which rendered differently from the snapshot every existing board carries (disk available read 761 GB instead of 76 GB).
- The plugin already ships assets/sys-status-widget.html, byte-identical to the reference snapshot (sha256 0494d32a892e, 66,813 bytes). The nudge now writes that snapshot: contentKind html, 12x8, position 0, full-bleed manifest, granted with granted_sha equal to sha256.
- Automation surfaces are skipped: :subagent:, :cron: and :openai: sessions never receive a board.

## 1.6.16 (2026-11-16)

Stop the board nudge on automation surfaces.

- The nudge fired on every session, so subagent runs received a pin for the
  sys-status widget they can never render. Each run left an empty panel on the
  board, and archiving the session hid it without removing it.
- The hook now returns early for session keys containing :subagent: or :cron:,
  before any bookkeeping. Interactive surfaces behave exactly as before.
- Seven empty panels left behind by earlier runs were removed from board_tabs /
  board_widgets; session files and transcripts were untouched.

## 1.6.15 (2026-11-15)

Add a one-page install checklist for a fresh machine.

- INSTALL.md covers the four steps a new install needs: install the plugin and
  allow it, run scripts/install-sysmetrics.sh for the metrics endpoint, set the
  decision endpoint plus a 0600 credential file, then opt into the nudge lanes.
  Every step carries its own verification command and the symptom when skipped.
- No credential ships in the package. The document uses placeholders only and
  states the 0600/0700 file rules; the real key stays in
  ~/.openclaw/.secrets/decision-model.key on the host.

## 1.6.14 (2026-11-15)

Ship the pieces that were committed but never packed.

- hooks/board-archive-unpin was in the repository since 1.6.11 but missing from
  the package files list, so installers never got it. hooks, sysmetrics and
  scripts are now declared in files.
- The board reads host metrics from a loopback endpoint that lives outside the
  gateway, so a fresh machine had no numbers. sysmetrics/sysmetrics.mjs now ships
  with scripts/install-sysmetrics.sh, which creates a self-signed certificate,
  writes and enables the user unit, then checks for HTTP 200.
- The service honours SYSMETRICS_CERT_DIR and SYSMETRICS_CACHE_DIR so it no longer
  assumes /data/work paths.
- README documents the endpoint, the install step and the symptom when it is
  missing (board shows 网关断开 · 重连中 with values but no metrics).

## 1.6.13 (2026-11-15)

Ship the correct board and stop shipping stale copies of it.

- The generator assumed a single script block. The board asset is a full page
  carrying two copies of the bridge shell (13 blocks), so the generated module no
  longer compiled and the browser bundle stayed on the 13 Nov build. The
  generator now reads the last document, takes the one script that renders
  #oa-sys, and keeps only body markup.
- Page-level CSS (:root, *, html,body, scrollbars, h1) is excluded from the widget
  markup so it cannot restyle the Control UI shell.
- Exactly one browser bundle is kept (dist/control-ui/3df814af06d1); the three
  stale bundles, the old 31 KB asset copy and the stale build-capture copies are
  gone.

## 1.6.12 (2026-11-15)

Fix the plugin manifest version drifting behind the package version.

- `openclaw.plugin.json` was still 1.6.10 while `package.json` was 1.6.11, so
  installers read the wrong version. Both fields are now in lockstep.

## 1.6.11 (2026-11-15)

Board widget: pin the sys-status card as a full-bleed dashboard panel.

- `presentation: "full-bleed"` is now part of the documented pin payload; it must
  be a top-level field (inside `placement` the Gateway rejects it with
  `INVALID_REQUEST`).
- Documented that `placement.size` has to stay `full` (12x8). Shrinking the card
  afterwards keeps the manifest declaration but renders it as a sidebar
  attachment again.
- Documented the remove-then-put requirement when swapping content kinds, and the
  verification query (12x8 / granted / granted_sha === sha256 / full-bleed).

## Unreleased

- sys-status board widget: survive a Gateway restart or a dropped link instead of
  going blank. `dispose()` no longer clears the rendered markup, `mount()` reuses
  an existing root, and a watchdog re-attaches/rebuilds the card and restarts the
  polling loop. Reads go through the current activation's host rather than the
  one captured at mount. The header now reports the last successful update and
  `网关断开 · 重连中` while reads fail, and the loop refreshes immediately on
  `visibilitychange` / `online`.

## 1.6.9

Targets OpenClaw 2026.9.9.

- Control UI accessory: the appearance panel's button X/Y offset now moves the
  placed box instead of transforming only the painted track. Before, the track
  (the pill) was drawn at the nudged coordinate while the button box - the click
  target and the native `title` tooltip anchor - stayed behind, so the left pill
  and the empty space near the send button both toggled the switch, and the hint
  appeared over the send area. Box, hit area, tooltip and paint now share one
  coordinate.
- The label keeps only the part of its offset that differs from the button's, so
  existing saved appearances look the same while the hit area follows the switch.
- The setup panel anchors to the switch itself rather than the accessory slot.
- The accessory box is pinned to its content and only the switch receives pointer
  events, so the host's full-row slot can no longer swallow clicks meant for the
  send/mic controls.

## 1.6.8

Local build. Host: OpenClaw 2026.9.9.

- Control UI accessory: appearance panel (font size; button X/Y; label X/Y; whole control X/Y), 0.1px steps, direct numeric entry, saved to localStorage
- Anchoring: candidates restricted to the textarea's own row, so a task-progress card inside the composer no longer donates its buttons or text as anchors
- Setup panel can be summoned by a one-shot flag file read through the session action, or toggled with Ctrl+Alt+D
- Text and toggle move independently; the control's hit area no longer moves with the label

## 1.6.7

Targets OpenClaw 2026.9.9.

- Match the HTML lane's monospace family. That lane's shell defines
  `--font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`, while
  the Control UI page maps its own mono to `--mono` (a different family). The
  widget's chain fell through `--mono`, so the native widget painted a different
  typeface. `--mono` is out of the chain; both lanes now resolve the same system
  mono stack.

## 1.6.6

Targets OpenClaw 2026.9.9.

- Give the widget's monospace text a working fallback chain. The fragment reads
  `var(--font-mono)`, which the sandboxed HTML lane's theme bridge defines but the
  Control UI page does not (that page defines `--mono`), so in the native widget
  the values fell back to the inherited proportional font and lost the intended
  mono look. The chain is now
  `var(--font-mono, var(--mono, ui-monospace, SFMono-Regular, Menlo, Consolas,
  "Liberation Mono", monospace))` — unchanged in the HTML lane, correct in the page.

## 1.6.5

Targets OpenClaw 2026.9.9.

- Mount the native widget in a shadow root. In the light DOM the Control UI's
  own stylesheet reached the fragment's inner elements — the host ships classes
  such as `.badge` and `.metric` with their own font family and sizes — so the
  widget's typography drifted from the sandboxed HTML lane, which is isolated.
  Theme custom properties still inherit through the shadow boundary.

## 1.6.4

Targets OpenClaw 2026.9.9.

- Pin the widget's typography to the host theme. The native board widget renders
  inside the Control UI page and so inherited the surrounding container's font,
  which differs from the sandboxed HTML lane's shell (that shell uses
  `var(--font-body, ui-sans-serif, system-ui, …)`). `#oa-sys` now sets the same
  family expression, a line height, and keeps the fixed 12px base.

## 1.6.3

Targets OpenClaw 2026.9.9.

- Fix the native sys-status widget under the Control UI CSP. That page serves
  `script-src 'self'` with no `'unsafe-inline'`, so the injected inline
  `<script>` never ran and the widget sat on its initial 读取中… badge. The
  fragment's logic is now compiled into the browser bundle by
  `scripts/generate-widget.mjs`, and the render function looks its nodes up from
  its own root instead of `document`.
- Route the host-metrics read through the plugin: `connect-src` does not cover
  the metrics origin, so the backend exposes `typed-decisions.metrics`
  (`operator.read`, loopback fetch) and the widget reads it through
  `host.request`.

## 1.6.2

Targets OpenClaw 2026.9.9.

- Give the sys-status widget a native board-widget kind (`typed-decisions:sys-status`)
  and pin it through the core `dashboard` tool instead of `show_widget`. The host
  exposes `show_widget` only to runs whose originating client declares the
  inline-widgets capability, so a channel run (for example a Feishu turn) never had
  it: the nudge there could only fail and spend the session's one slot. `dashboard`
  is available on every surface, so the same guidance now mounts the widget in any
  session.
- Register the matching Control UI descriptor (`surface: "widget"`) and declare
  `uiCapabilities`, so the kind is a trusted dashboard renderer any session can put
  on its board.
- Mount the widget in the light DOM and bridge its `openclaw.data.read` handle to the
  plugin host's authenticated Gateway request (a shadow root hid the markup from the
  fragment's own `getElementById`, and the sandboxed-lane bridges do not exist in the
  Control UI page).
- Keep the embedded widget HTML generated from `assets/sys-status-widget.html` in the
  browser build instead of a manual copy.

## 1.6.1

Targets OpenClaw 2026.9.9.

- Gate the sys-status nudge on the turn's finalized tool surface. The guidance
  needs show_widget, which the host exposes only to runs from an inline-capable
  client (Control UI, supported native apps, Discord Activities) or an explicitly
  allowed scheduled pinned-only surface. A channel run without an inline client —
  for example a Feishu turn — never receives it, so the old nudge there could only
  burn the session's one slot and then fail. Registration moved from
  agent_turn_prepare to before_prompt_build with requiresToolAuthority, and the
  guidance is injected only when ctx.toolAuthority allows a widget author; when the
  host cannot prove that authority the handler is skipped (fail closed).
- Count a session as nudged only when the guidance is actually appended, so a turn
  the gate rejects does not spend the session's one nudge.

## 1.6.0

Targets OpenClaw 2026.9.6.

- Port the sys-status dashboard widget nudge from the retired `memory-lancedb-cip`
  plugin: once per session the plugin asks the agent to pin the shared `sys-status`
  widget on that session's board — hook-only (`agent_turn_prepare`), no other
  capability, and it never touches the decision lanes.
- Config-driven, no baked defaults: the nudge stays OFF until the operator sets
  `sysStatus.netOrigins` (optional `sysStatus.tools`, `sysStatus.widgetPath`,
  `sysStatus.enabled`). The widget HTML ships as `assets/sys-status-widget.html`.
## 1.5.1

Targets OpenClaw 2026.9.6.

- Keep the switch on screen: rank the pane that owns the accessory first, then
  genuinely visible composers (`checkVisibility({ checkOpacity: true })`, with a
  computed-style opacity walk as a fallback), then width. The Control UI keeps
  whole chat panes mounted in `.chat-pane-cache`, stacked in one grid cell at
  `opacity: 0`, so a cached pane's composer keeps a real box and used to capture
  the anchor — the switch was placed correctly once and then froze while the
  composer on screen moved. An accessory whose own pane is cached stays hidden.
- Keep the horizontal anchor inside the composer. The access-mode chip lookup
  matched only `button`/`span`/`div` and took the narrowest hit; on a freshly
  opened session page the chip renders through a custom element, so the narrowest
  hit collapsed to a full-width row whose right edge is the composer's own right
  edge, and `right + 16` parked the switch just outside it until the next reload.
  The lookup now matches every element, keeps only the tightest (non-nesting)
  hits, prefers the chip's own control, and the final position is clamped inside
  the composer shell; the composer box and the control lookup are scoped to
  `.agent-chat__composer-shell` instead of walking up from the textarea into a
  page container.
- Place from a post-layout hook. A sidebar drag moves the composer without
  resizing it (the shell is capped by `max-width`), so no resize callback fired
  and the switch waited for the animation-frame loop, whose callback measures the
  previous frame's layout and therefore painted a frame behind the composer.
  Observe the ancestor whose width actually tracks the pane and place from that
  callback (after layout, before paint); scrolling places straight away.
- Follow at frame rate instead of on a signal-triggered burst: the composer shell
  and the anchored control are measured each frame and a full placement runs only
  when that geometry actually moved, with a 250 ms poll as a backstop. Layout
  signals only mark the geometry stale, so a window drag cannot stack a
  synchronous placement on top of the frame pass. Visibility probes are skipped
  when only one composer is on screen.
- Keep following even if the animation-frame loop stalls: `place()` is
  exception-guarded, a 400 ms timer watchdog re-places independently of rAF, and
  `visibilitychange` / `pageshow` re-sync.
- The probe (`window.__openclawTypedDecisions.probe()`) additionally reports
  `loopTicks` / `lastLoopAt`, `places` / `lastPlaceAt`, `reason`, `candidates`,
  `hiddenCandidates`, `anchorDetail` and `placementError`.

## 1.5.0

- Follow the toolbar continuously instead of only on window resize. A low-frequency
  poll (250 ms) keeps the switch locked to the composer row, and any layout signal
  — window resize, viewport resize/scroll, fullscreenchange, or an observed element
  resize — switches to a short per-frame burst (800 ms), so the switch never drifts
  while the page is being resized and stays put relative to the toolbar when the
  chat pane moves horizontally.
- Observe the geometry actually used (the composer box and the admission control)
  instead of `document.documentElement` alone, and write styles only when the
  computed target changed, so continuous syncing causes no layout churn.

## 1.4.1

- Fix the session read: the plugin read its extension from `api.runtime.sessions`,
  which does not exist — the plugin runtime exposes session access as
  `api.runtime.agent.session`. The old `typeof read !== "function" -> return false`
  guard turned that into a permanent "off": `sessions.pluginPatch` writes
  succeeded, but the Control UI read action and the `agent_turn_prepare` hook never
  saw them, so the switch could never take effect. Read via `agent.session` (old
  path kept as fallback) and log a warning instead of hiding the failure.

## 1.4.0

- Anchor the switch to the composer toolbar row instead of a bottom offset.
  Vertical placement is centred on the row's trailing control (the send/mic
  button), which is stable however the composer box's height is composed — the
  previous `bottom - dy` math landed the switch over the input placeholder.
  Horizontal placement anchors after the admission control (matching
  `完全访问|只读|保护|工作区|Full access|Read-only|Guarded|Workspace`, cached 2 s)
  with a 16 px gap, so it sits between that control and the model picker; when
  the control cannot be found it falls back to the numeric offset.
- Probe `placement.anchor` now reports `after-admission` or `composer-offset` so
  which path was taken is visible from the console.

## 1.3.3

- Fix the state read: the plugin's `decision-intervention.state` action declares
  an empty-object schema, so `plugins.sessionAction` must carry `payload: {}`.
  Omitting it made the host reject every read with
  `INVALID_REQUEST … does not match schema: <root>: must be object`, which the
  UI painted as an error (red label) on first paint until the first successful
  write cleared it. The read now sends the payload, and retries once.
- Separate read failures from write failures (`errorKind`): only a failed
  **write** marks the control as errored; a read failure stays diagnostic
  (`lastError` in the probe plus a console warning) instead of recolouring the
  label, since it does not mean the control itself is broken.

## 1.3.2

- Keep the on-state colour tied to the host theme (`var(--accent, #2f7cf6)`). The
  1.3.1 attempt to force green is withdrawn at the owner's request — the red seen
  here is the theme accent, not an error, and it should stay consistent with the
  rest of the UI. The real error state is still distinguishable by its red label
  text (`data-state="error"`).

## 1.3.1

- Placement tweak from the owner's review: default offset becomes `{x: 61, y: 24}`
  (15 px right, 10 px down from the 1.3.0 defaults), so the switch sits where the
  red-box annotation pointed.
- Drop the switch's border and drop shadow; it now reads as a bare control in the
  composer row.

## 1.3.0

- Put the original「决策介入」switch back and **move it by offset** into the chat
  composer row instead of swapping registration surfaces. The control is still a
  `registerAccessory` (session-header) mount, positioned with `position: fixed`
  at coordinates derived from the composer box (`left = composer.left + dx`,
  `top = composer.bottom - dy`), re-computed on resize/scroll/layout changes.
  A fixed element escapes ancestor clipping and the explicit z-index keeps it on
  top, so it is neither clipped by the transcript nor covered by app overlays.
  Supersedes the 1.2.0 composer-action approach, which replaced the control's
  look and feel; the owner wanted this control relocated, not replaced.
- Offsets default to `{x: 46, y: 34}` and are tunable live from the page:
  `window.__openclawTypedDecisions.nudge(dx, dy)` returns the new offset. The
  probe reports `placement` (anchored / offset / left / top / anchor) alongside
  the previous `hitTest`, so the placement can be verified from the console.
- Falls back to the plain session-header position when no composer is on screen
  (non-chat views), and hides while its pane is not presented.

## 1.2.0

- Move「决策介入」from the session header into the chat **composer toolbar**
  (`registerAction` with `placement: "composer"` instead of `registerAccessory`),
  so it sits in the input row beside the other composer controls. The host
  renders the action inside the composer's own stacking context, so it stays
  above the message layer without the plugin managing z-index.
- The control is now a host-rendered action with a state-aware label
  (`决策介入 · 开` / `决策介入 · 关`, `disabled` while a write is in flight)
  instead of a custom shadow-DOM switch, because `registerAccessory` only offers
  the `session-header` placement this change moves away from.
- Rework the probe: it now reports `activated`, per-session `checked`, `loaded`,
  `pending`, `lastError`, `writes` and `updatedAt`
  (`window.__openclawTypedDecisions.probe()`). The click-occlusion hit test is
  gone with the custom element — the host owns the button's layering now.

## 1.1.2

- Fix a scope bug in the browser entry: the probe's element list was declared
  inside `registry()` while `mount()`/`render()` referenced it directly, so the
  accessory threw `ReferenceError: elements is not defined` at mount time and
  the Control UI showed "retry plugin view". The registry now owns `add`/`drop`
  operations and exposes its state.
- Type-check the browser source (`tsc --noEmit`, `npm run typecheck`) as part of
  `npm run build`, so this class of error fails the build instead of the page.

## 1.1.1

- Bundle the host SDK into the browser entry instead of emitting a bare
  `openclaw/plugin-sdk/control-ui` import. This host serves user-installed
  plugin UI without an import map, so the bare import failed module resolution
  and the plugin never activated (`status: failed`, "Failed to resolve module
  specifier") — matching the bundled Workboard asset, which ships no imports.
- Drop the non-contract `label` field from `registerAccessory`.

## 1.1.0

- Adds a native Control UI accessory: the **「决策介入」** switch in the chat
  window's session header (switch control to the left of the label). It reads
  and writes this plugin's session extension, so the state is per session and
  survives a page reload.
- Adds the `decision-intervention` session extension (mirrored to the
  `decisionIntervention` session slot) plus the `decision-intervention.state`
  session action that the accessory uses to read the current value.
- Adds an `agent_turn_prepare` prompt hook: while a session has 决策介入 on, the
  turn gets guidance to route judgments through the decision model
  (`typed_decide`) instead of guessing. The hook is optional host surface —
  without `hooks.allowConversationAccess` the registration is blocked and the
  provider keeps working unchanged.
- Ships a prebuilt browser bundle (`dist/control-ui/<hash>/index.js`) declared
  through `openclaw.plugin.json.controlUi`; build it with
  `npm run build` (`scripts/build-ui.mjs`, esbuild). Loading it in the Control
  UI requires **Settings → Labs → Custom plugin UI**.
- The accessory carries its own probe (`window.__openclawTypedDecisions.probe()`)
  that reports mount state and a `document.elementFromPoint` hit test, so an
  overlay stealing clicks is detected without repeated manual clicking.

## 1.0.0

Initial release, targeting OpenClaw 2026.9.6.

- Registers the `typed-decisions` decision provider and the static model
  `typed-decisions/decision-model-preview`, so it appears in the Control UI
  **Decision** picker.
- Bridges OpenClaw's `choice` / `score` / `boolean` questions onto the System One
  API (`POST <endpoint>/compatible-mode/v1/systemone`), returning reported
  labels, probability distributions, confidence, and token usage.
- Adds the optional `typed_decide` tool for explicit agent-side evaluations.
- Reads its credential from a `0600` key file (default
  `~/.openclaw/.secrets/decision-model.key`); no build step and no runtime
  dependencies.
- Every downstream failure maps to a typed `unavailable` reason; caller
  cancellation rejects, per the decision-provider contract.

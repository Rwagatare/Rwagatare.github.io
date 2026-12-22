"""The doc's diagrams, as SVG: architecture, data model, sitemap, a task's sequence, and wireflows."""
import html

from wire import ACCENT, FONT, INK, LINE, MID, MONO, SOFT, el, wireframe

e = lambda s: html.escape(s, quote=True)
TINT = "#f5f6f8"


def _box(x, y, w, h, title, lines=(), *, fill="#fff", stroke=INK, dash=False, tsize=15, sub=None):
    d = ' stroke-dasharray="6 5"' if dash else ""
    out = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="1.4"{d}/>',
           f'<text x="{x + 14}" y="{y + 24}" font-family="{FONT}" font-size="{tsize}" font-weight="650" fill="{INK}">{e(title)}</text>']
    if sub:
        out.append(f'<text x="{x + 14}" y="{y + 42}" font-family="{MONO}" font-size="10.5" fill="{SOFT}">{e(sub)}</text>')
    top = y + (60 if sub else 46)
    for i, ln in enumerate(lines):
        out.append(f'<text x="{x + 14}" y="{top + i * 19}" font-family="{FONT}" font-size="12.5" fill="{MID}">{e(ln)}</text>')
    return "".join(out)


def _arrow(x1, y1, x2, y2, label="", *, both=False, dy=-8, color=INK, dash=False, anchor="middle", lx=None, ly=None):
    d = ' stroke-dasharray="5 4"' if dash else ""
    s = f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="1.5"{d} marker-end="url(#ah)"{" marker-start=\"url(#ah)\"" if both else ""}/>'
    if label:
        tx = lx if lx is not None else (x1 + x2) / 2
        ty = ly if ly is not None else (y1 + y2) / 2 + dy
        for i, ln in enumerate(label.split("\n")):
            s += f'<text x="{tx}" y="{ty + i * 14}" text-anchor="{anchor}" font-family="{MONO}" font-size="10.5" fill="{MID}">{e(ln)}</text>'
    return s


DEFS = (f'<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
        f'<path d="M0 0 L10 5 L0 10 z" fill="{INK}"/></marker>'
        f'<marker id="ahA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
        f'<path d="M0 0 L10 5 L0 10 z" fill="{ACCENT}"/></marker></defs>')


def architecture():
    W, H = 1000, 600
    s = [f'<svg viewBox="0 0 {W} {H}" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Guild Lab architecture">', DEFS]
    s.append(f'<rect x="8" y="8" width="672" height="584" rx="14" fill="{TINT}" stroke="{SOFT}" stroke-width="1.2" stroke-dasharray="7 6"/>')
    s.append(f'<text x="24" y="34" font-family="{MONO}" font-size="11" letter-spacing=".08em" fill="{SOFT}">YOUR MAC</text>')
    # The app, with the page inside it
    s.append(_box(28, 48, 290, 528, "Guild Lab.app", sub="SWIFT · macOS 14+"))
    for i, ln in enumerate(["Window, or a compact panel at the notch", "Menu-bar item and a global shortcut", "Lock: Touch ID or the Mac's password", "Voice: calls and “Hey Chief” on device", "Updates"]):
        s.append(f'<text x="42" y="{120 + i * 19}" font-family="{FONT}" font-size="12.5" fill="{MID}">{e(ln)}</text>')
    s.append(_box(44, 236, 258, 322, "The page", ["One WKWebView: the whole UI", "Views: pure functions → HTML", "One store (the workspace)", "One Gateway connection", "Every reply checked by strict", "  TypeBox decoders", "Content-Security-Policy: loopback", "  sockets only, no remote code"],
                  fill=TINT, sub="TYPESCRIPT · ESBUILD"))
    s.append(f'<text x="58" y="540" font-family="{MONO}" font-size="10" fill="{SOFT}">webkit.messageHandlers.guild ⇄ guildHost</text>')
    # The engine
    s.append(_box(400, 48, 264, 528, "Guild Lab's engine", sub="OPENCLAW 2026.11.3 · PINNED"))
    for i, ln in enumerate(["Gateway: loopback only, token,", "  device pairing (Ed25519)", "Agents: the Chief of Staff", "  and each worker", "Scheduler: tasks as jobs", "Sessions: chats and task runs", "Approvals held until you click", "Sign-ins and keys, in its folder", "Runs on its bundled Node"]):
        s.append(f'<text x="414" y="{120 + i * 19}" font-family="{FONT}" font-size="12.5" fill="{MID}">{e(ln)}</text>')
    s.append(_box(414, 296, 234, 170, "Guild Lab's plugins", ["Permissions: outside changes ask", "Browser gate: acting asks first", "Its own headless browser", "Google: sign-in + MCP bridge", "Analytics' daily record", "Voice · channel access · log"], fill=TINT, tsize=13.5))
    s.append(_box(414, 476, 234, 82, "Workers' browser", ["Its own profile, never your Chrome", "Watch live; take over in the app"], fill=TINT, tsize=13.5))
    # Links between them
    s.append(_arrow(302, 330, 414, 330, "WebSocket\nloopback\nprotocol 4", both=True, dy=-40))
    s.append(_arrow(318, 140, 400, 140, "starts,\nstops", dy=-26))
    # Outside
    s.append(f'<text x="712" y="34" font-family="{MONO}" font-size="11" letter-spacing=".08em" fill="{SOFT}">OUTSIDE · ONLY WHAT YOU CONNECT</text>')
    s.append(_box(712, 48, 280, 120, "The AI you pick", ["ChatGPT (sign in), Claude, Gemini,", "Grok, OpenRouter and more (key)", "The thinking happens here"]))
    s.append(_box(712, 188, 280, 100, "Google", ["Gmail, Drive, Calendar through", "Google's hosted MCP servers"]))
    s.append(_box(712, 308, 280, 82, "Channels", ["e.g. Telegram, to reach a worker"]))
    s.append(_box(712, 410, 280, 82, "The web", ["Sites a worker opens in its browser"]))
    for y in (108, 238, 349):
        s.append(_arrow(664, y, 712, y))
    s.append(_arrow(648, 517, 712, 451))
    s.append("</svg>")
    return "".join(s)


def data_model():
    W, H = 1000, 335
    s = [f'<svg viewBox="0 0 {W} {H}" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Guild Lab data model">', DEFS]
    def ent(x, y, w, name, engine, fields):
        h = 52 + 18 * len(fields)
        out = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="#fff" stroke="{INK}" stroke-width="1.3"/>',
               f'<rect x="{x}" y="{y}" width="{w}" height="40" rx="8" fill="{TINT}" stroke="{INK}" stroke-width="1.3"/>',
               f'<text x="{x + 12}" y="{y + 18}" font-family="{FONT}" font-size="14" font-weight="650" fill="{INK}">{e(name)}</text>',
               f'<text x="{x + 12}" y="{y + 33}" font-family="{MONO}" font-size="10" fill="{SOFT}">{e(engine)}</text>']
        for i, f in enumerate(fields):
            out.append(f'<text x="{x + 12}" y="{y + 60 + i * 18}" font-family="{MONO}" font-size="11" fill="{MID}">{e(f)}</text>')
        return "".join(out)
    s.append(ent(10, 10, 220, "Worker", "engine: agent", ["id, name, model", "AGENTS.md  its job", "IDENTITY.md  department", "tools.alsoAllow / deny"]))
    s.append(ent(10, 200, 220, "Chief of Staff", "engine: agent “chief”", ["agent:chief:main", "USER.md  you, the company", "acts on nothing itself"]))
    s.append(ent(300, 10, 220, "Task", "engine: cron job", ["schedule: at | cron + tz", "now = at +2 s", "weekdays = 1-5", "isolated agent turn"]))
    s.append(ent(300, 200, 220, "Chat", "engine: session", ["agent:<worker>:<rest>", "messages, model, thinking"]))
    s.append(ent(590, 10, 200, "Run", "engine: cron run", ["status ok | error", "session", "agent:<w>:cron:<job>"]))
    s.append(ent(590, 200, 200, "Inbox thread", "page: derived", ["a task's chat, once", "its worker wrote", "guild-inbox block:", "question | approval"]))
    s.append(ent(850, 10, 140, "Connection", "MCP server", ["mcp.servers.<n>", "given by alsoAllow", "<n>__*"]))
    s.append(ent(850, 200, 140, "Proposal", "guild-chief block", ["worker | task", "approved by you"]))
    for a in [(230, 60, 300, 60, "has"), (520, 60, 590, 60, "runs as"), (410, 136, 410, 200, "writes in"),
              (230, 250, 300, 250, "talks in"), (230, 100, 850, 100, "")]:
        x1, y1, x2, y2, lab = a
        if lab:
            s.append(_arrow(x1, y1, x2, y2, lab, dy=-6))
    s.append(_arrow(690, 130, 690, 200, "becomes", lx=698, ly=172, anchor="start"))
    s.append(_arrow(790, 236, 850, 236, "", dash=True))
    s.append(_arrow(120, 200, 120, 150, "proposes\nworkers", dy=6, lx=168, ly=168, anchor="middle"))
    s.append(f'<path d="M230 120 C 560 160, 760 140, 850 70" fill="none" stroke="{INK}" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ah)"/>'
             f'<text x="560" y="160" text-anchor="middle" font-family="{MONO}" font-size="10.5" fill="{MID}">uses only what it was given</text>')
    s.append("</svg>")
    return "".join(s)


def sitemap():
    W, H = 1000, 360
    s = [f'<svg viewBox="0 0 {W} {H}" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Guild Lab sitemap">', DEFS]
    def node(x, y, w, t, sub="", fill="#fff", size=13):
        out = f'<rect x="{x}" y="{y}" width="{w}" height="{46 if sub else 34}" rx="8" fill="{fill}" stroke="{INK}" stroke-width="1.3"/>' \
              f'<text x="{x + w / 2}" y="{y + 21}" text-anchor="middle" font-family="{FONT}" font-size="{size}" font-weight="600" fill="{INK}">{e(t)}</text>'
        if sub:
            out += f'<text x="{x + w / 2}" y="{y + 37}" text-anchor="middle" font-family="{MONO}" font-size="9.5" fill="{SOFT}">{e(sub)}</text>'
        return out
    s.append(node(420, 10, 160, "Guild Lab window", "sidebar", TINT))
    cols = [("Chief of Staff", "chat + proposals"), ("Today", "desk · team · week"), ("Inbox", "needs you · done"), ("Workers", "your team"),
            ("Analytics", "done · failed · cost"), ("Worker chats", "chat · Watch"), ("Settings", "look · connections")]
    xs = [10 + i * 140 for i in range(7)]
    for (t, sub), x in zip(cols, xs):
        s.append(f'<path d="M500 56 V 74 H {x + 63} V 96" fill="none" stroke="{SOFT}" stroke-width="1.2"/>')
        s.append(node(x, 96, 126, t, sub))
    kids = {0: ["Approve / Not now", "Ask for a worker"], 1: ["Approve · Deny", "This week"], 2: ["Approval card", "Morning brief"],
            3: ["Add a worker", "A worker's page", "Give a task"], 4: ["Overview · Team", "Departments", "Give to a worker"], 5: ["Watch live", "Take over"],
            6: ["Connections", "Models · Voice", "Data and privacy"]}
    for i, items in kids.items():
        for j, t in enumerate(items):
            y = 172 + j * 44
            s.append(f'<path d="M{xs[i] + 63} {y - 14 if j else 142} V {y}" fill="none" stroke="{SOFT}" stroke-width="1.2"/>')
            s.append(node(xs[i], y, 126, t, size=12))
    s.append(node(10, 310, 300, "First run: AI → model → you → your team", fill=TINT))
    s.append(node(340, 310, 330, "Notch panel: Today · Inbox · Workers · Chief", fill=TINT))
    s.append(node(700, 310, 290, "Menu bar · ⌥Space to talk · “Hey Chief”", fill=TINT))
    s.append("</svg>")
    return "".join(s)


def sequence():
    W, H = 1000, 640
    lanes = [("You", 70), ("The page", 290), ("Engine", 520), ("Worker (agent)", 720), ("AI provider", 920)]
    s = [f'<svg viewBox="0 0 {W} {H}" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A task, end to end">', DEFS]
    for name, x in lanes:
        s.append(f'<rect x="{x - 70}" y="8" width="140" height="34" rx="8" fill="{TINT}" stroke="{INK}" stroke-width="1.3"/>'
                 f'<text x="{x}" y="30" text-anchor="middle" font-family="{FONT}" font-size="13" font-weight="650" fill="{INK}">{e(name)}</text>'
                 f'<line x1="{x}" y1="42" x2="{x}" y2="{H - 10}" stroke="{LINE}" stroke-width="1.2" stroke-dasharray="4 4"/>')
    X = dict(lanes)
    steps = [
        ("You", "The page", "Give a task: “Check receipts, flag over $50” · Now"),
        ("The page", "Engine", "cron.add { at: now + 2 s, isolated agent turn }"),
        ("Engine", "The page", "event cron · started"),
        ("Engine", "Worker (agent)", "runs the task in session agent:bookkeeper:cron:<job>"),
        ("Worker (agent)", "AI provider", "model calls; tools it was given"),
        ("AI provider", "Worker (agent)", "replies"),
        ("Engine", "The page", "chat deltas stream into the run"),
        ("Worker (agent)", "Engine", "final reply ends with a guild-inbox approval block"),
        ("Engine", "The page", "event cron · finished, sessions.changed"),
        ("The page", "You", "Inbox and Today: “Needs you · Approve R-05 ($84.20)”"),
        ("You", "The page", "Approve"),
        ("The page", "Engine", "chat.send “Approve R-05” as your reply"),
        ("Engine", "Worker (agent)", "a follow-up run reads your answer"),
        ("Engine", "The page", "“Approved and filed R-05” · thread moves to Done"),
    ]
    for i, (a, b, label) in enumerate(steps):
        y = 74 + i * 40
        x1, x2 = X[a], X[b]
        pad = 6 if x2 > x1 else -6
        mine = a == "You" or b == "You"
        col = ACCENT if mine else INK
        s.append(f'<line x1="{x1 + pad}" y1="{y}" x2="{x2 - pad}" y2="{y}" stroke="{col}" stroke-width="1.6" marker-end="url(#{"ahA" if mine else "ah"})"/>')
        tx = min(x1, x2) + 8
        s.append(f'<text x="{tx}" y="{y - 7}" font-family="{MONO}" font-size="10.5" fill="{MID}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">{e(label)}</text>')
    s.append("</svg>")
    return "".join(s)


def wireflow(steps, *, per_row=3):
    """steps: [(screen, click_text, click_cls, action_label)], the last with click None. Thumbnails joined by the action taken."""
    n = len(steps)
    TW, TH, GAP = 300, 194, 86
    cols = per_row  # a fixed width, so every flow draws at the same scale
    W = cols * TW + (cols - 1) * GAP
    rows = (n + cols - 1) // cols
    H = rows * (TH + 70) - 40
    s = [f'<svg viewBox="0 0 {W} {H}" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireflow">', DEFS]
    for i, (screen, text, cls, action) in enumerate(steps):
        r, c = divmod(i, cols)
        x, y = c * (TW + GAP), r * (TH + 70) + 22
        click = el(screen, text, cls) if text else None
        inner = wireframe(screen, click=click, width=TW).replace('<svg class="wf" ', f'<svg class="wf" x="{x}" y="{y}" height="{TH}" ', 1)
        s.append(inner)
        s.append(f'<text x="{x}" y="{y - 8}" font-family="{MONO}" font-size="11" letter-spacing=".06em" fill="{SOFT}">{i + 1:02d} · {e(screen.replace("-", " ").upper())}</text>')
        if i < n - 1:
            if c < cols - 1:
                ax1, ay = x + TW + 6, y + TH / 2
                s.append(f'<line x1="{ax1}" y1="{ay}" x2="{ax1 + GAP - 12}" y2="{ay}" stroke="{ACCENT}" stroke-width="2" marker-end="url(#ahA)"/>')
                s.append(f'<text x="{ax1 + (GAP - 12) / 2}" y="{ay - 10}" text-anchor="middle" font-family="{FONT}" font-size="12" font-weight="600" fill="{ACCENT}">{e(action)}</text>')
            else:
                bx, by = x + TW / 2, y + TH + 6
                s.append(f'<path d="M{bx} {by} V {by + 20} H {TW / 2} V {by + 52}" fill="none" stroke="{ACCENT}" stroke-width="2" marker-end="url(#ahA)"/>')
                s.append(f'<text x="{bx - 8}" y="{by + 15}" text-anchor="end" font-family="{FONT}" font-size="12" font-weight="600" fill="{ACCENT}">{e(action)}</text>')
    s.append("</svg>")
    return "".join(s)

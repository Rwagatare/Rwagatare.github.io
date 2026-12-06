"""Build src/components/demos/guildTour.js, the Guild try-it tour, from the real screens' geometry.

The screens and their geometry come from the Guild intro film's shoot (~/dev/guild-intro-video,
tools/shoot/shoot7.mjs): each window is the real 1240 x 800 page, each card a real dialog, and each
rect the real button's position. Every step's hotspot is that button, so a click leads to the screen
the app really shows next.
python3 scripts/guild-tour.py <path to geometry.json>"""
import json, sys

g = json.load(open(sys.argv[1]))
r1 = lambda v: round(v, 1)
box = lambda r, at=None: {k: r1(r[k] + ((at or {}).get("x" if k == "x" else "y", 0) if k in ("x", "y") else 0)) for k in ("x", "y", "w", "h")}
def card(name, at=None, scrim=False):
    c = g[name]; a = at or c["at"]
    return {"src": name, "x": r1(a["x"]), "y": r1(a["y"]), "w": c["size"]["w"], "h": r1(c["size"]["h"]), "r": int(float(c["radius"].rstrip("px"))), "scrim": scrim}
def field(name, key, text, at=None, multi=False):
    c = g[name]; a = at or c["at"]; f = c[key]
    out = {**box(f, a), "padL": f.get("padL", 10), "text": text}
    if multi: out.update(padT=f["padT"], lh=float(f["lh"].rstrip("px")))
    return out

side = lambda win: g[win]["side"]
aw, ob = g["aw-empty"]["at"], g["ob-welcome"]["at"]
give_at = {"x": g["bk-on"]["give"]["x"], "y": g["bk-on"]["give"]["y"] + g["bk-on"]["give"]["h"] + 6}   # the panel opens under its button
name_f = field("aw-empty", "name", "Bookkeeper")
purpose_f = field("aw-empty", "purpose", "Checks receipts against the expense policy")
task_f = field("give", "text", "Check receipts, flag over $50", at=give_at, multi=True)
look = lambda n, key, sub=None: g[f"look-{n}"][key] if sub is None else g[f"look-{n}"][key][sub]
def swatch(n, name):   # a theme's circle sits above its name: the hotspot covers both
    t = look(n, "names", name); return {"x": r1(t["cx"] - 45), "y": r1(t["y"] - 62), "w": 90, "h": r1(t["h"] + 66)}

S = [
    dict(win="ob-stage", card=card("ob-welcome"), hot=box(g["ob-welcome"]["primary"], ob), label="Set up my team",
         say="Guild opens with your Chief of Staff. Set up your team."),
    dict(win="ob-stage", card=card("ob-pick"), hot=box(g["ob-pick"]["tiles"][0], g["ob-pick"]["at"]), label="ChatGPT",
         say="Pick the AI your team thinks with: ChatGPT."),
    dict(win="ob-stage", card=card("ob-pick-picked"), auto=900, say="ChatGPT it is. In the app you sign in to your ChatGPT plan here."),
    dict(win="ob-ready-win", hot=box(g["ob-ready-win"]["start"]), label="Start",
         say="Your team is ready: so far, just your Chief of Staff. Start."),
    dict(win="workers-0", hot=box(g["workers-0"]["add"]), label="Add worker",
         say="You start with your Chief of Staff. Add a worker."),
    dict(win="workers-0", card=card("aw-empty", scrim=True), hot=box(g["aw-empty"]["name"], aw), label="Name", type=name_f,
         say="Name it: click the Name box."),
    dict(win="workers-0", card=card("aw-empty", scrim=True), typed=[name_f], hot=box(g["aw-empty"]["purpose"], aw), label="What it does", type=purpose_f,
         say="Say what it does, in one line."),
    dict(win="workers-0", card=card("aw-filled", scrim=True), hot=box(g["aw-filled"]["create"], aw), label="Create worker",
         say="Create it, and it's on your team."),
    dict(win="workers-1", hot=box(g["workers-1"]["tiles"][0]["face"]), label="Bookkeeper",
         say="Bookkeeper is on your team. Open it."),
    dict(win="bk-off", hot=box([r for r in g["bk-off"]["rows"] if r["k"] == "web"][0]["sw"]), label="Use the web",
         say="Each worker gets only the tools you choose. Turn on Use the web."),
    dict(win="bk-on", hot=box(g["bk-on"]["give"]), label="Give a task",
         say="Other workers aren't changed. Now give Bookkeeper a task."),
    dict(win="bk-on", card=card("give", at=give_at), hot=box(g["give"]["text"], give_at), label="Task", type=task_f,
         say="Tell Bookkeeper what to do: click the box."),
    dict(win="bk-on", card=card("give-typed-now", at=give_at), hot=box(g["give-typed-now"]["week"], give_at), label="Every weekday 9:00",
         say="Now, or on a schedule: pick Every weekday 9:00."),
    dict(win="bk-on", card=card("give-typed", at=give_at), hot=box(g["give-typed"]["run"], give_at), label="Schedule",
         say="Schedule it."),
    dict(win="bk-on-badge", hot=box(side("bk-on-badge")["inbox"]), label="Inbox",
         say="Next weekday at 9:00, Bookkeeper runs the check and reports to one Inbox. Open the Inbox."),
    dict(win="inbox-1", hot=box(g["inbox-1"]["approve"]), label="Approve R-05 ($84.20)",
         say="Anything risky waits for you: one receipt is over the limit. Approve it."),
    dict(win="inbox-1-done", hot=box(side("inbox-1-done")["connections"]), label="Connections",
         say="One click, and it's decided: your answer goes back to Bookkeeper. Open Connections."),
    dict(win="cx", hot=box(g["cx"]["drive"]), label="Google Drive",
         say="Guild connects to the tools your business uses. Open Google Drive."),
    dict(win="cx-open", hot=box(side("cx-open")["chief"]), label="Chief of Staff",
         say="Only the worker who needs it gets it: here, Bookkeeper. Next, open your Chief of Staff."),
    dict(win="chief-1", hot=box(g["chief-1"]["approve"]), label="Approve",
         say="You asked Chief to keep an eye on supplier prices. It proposes a new worker, Clerk. Approve it."),
    dict(win="chief-2", hot=box(side("chief-2")["rows"][1]), label="Clerk",
         say="Clerk joined your team. Open Clerk."),
    dict(win="watch", hot=box(g["watch"]["takeOver"]), label="Take over",
         say="Watch Clerk work the web in Guild's own browser. Take over any time."),
    dict(win="watch-you", hot=box(side("watch-you")["inbox"]), label="Inbox",
         say="You're driving now; Clerk waits until you hand it back. Open the Inbox."),
    dict(win="brief-2", hot=box(side("brief-2")["settings"]), label="Settings",
         say="Every morning, a brief from Chief. Last, open Settings."),
    dict(win="look-0", hot=box(look(0, "dark")), label="Dark", say="Make Guild look the way you like. Try Dark."),
    dict(win="look-1", hot=swatch(1, "Grove"), label="Grove", say="Pick a theme: Grove."),
    dict(win="look-2", hot=box(look(2, "geometric")), label="Geometric", say="And a font: Geometric."),
    dict(win="look-3", hot=box(look(3, "light")), label="Light", say="Back to Light."),
    dict(win="look-4", hot=swatch(4, "Ocean"), label="Ocean", say="And Ocean."),
    dict(win="look-5", hot=box(look(5, "close")), label="Close", say="Close Settings."),
    dict(win="brief-2g", end=True, say="That's Guild. Your crew does the work. You make the calls."),
]
wins = sorted({s["win"] for s in S}); cards = sorted({s["card"]["src"] for s in S if "card" in s})
js = ("// Generated by scripts/guild-tour.py from the Guild intro film's real screens and their geometry.\n"
      "// Coordinates are in the app window's own pixels (1240 x 800). Don't edit by hand.\n"
      f"export const GUILD_WINDOW = {{ w: 1240, h: 800 }};\nexport const GUILD_STEPS = {json.dumps(S, indent=1)};\n")
open("src/components/demos/guildTour.js", "w").write(js)
print(len(S), "steps;", len(wins), "windows;", len(cards), "cards")

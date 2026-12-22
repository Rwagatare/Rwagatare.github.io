#!/usr/bin/env python3
"""Writes src/components/demos/guildScreens.js: where each Guild screen's real buttons are, and the
screen each one leads to, from the shoot's geometry.json (guild-intro-video tools/shoot/shoot-site.mjs).

    python3 scripts/guild-screens.py <shoot-out>/geometry.json

Every area is a real button, link, tile or sidebar item of the app's page, in window pixels (1240×800).
"""
import json, re, sys

geo = json.load(open(sys.argv[1]))
OUT = "src/components/demos/guildScreens.js"

# Site screen name -> the shoot's window shot.
SHOT = {
    "today": "today", "inbox": "inbox-1", "inbox-approved": "inbox-1-done", "brief": "brief-2",
    "workers": "workers-2", "add-worker": "aw-filled-win", "worker": "bk-on", "give": "give-win",
    "analytics": "analytics", "analytics-team": "analytics-team",
    "connections": "cx", "marketplace": "cx-market", "drive": "cx-open", "chief": "chief-1", "chief-approved": "chief-2",
    "watch": "watch", "take-over": "watch-you", "looks": "look-site",
    "setup-welcome": "ob-welcome-win", "setup-pick": "ob-pick-win", "setup-ready": "ob-ready-win",
}

# The sidebar, wherever the window shows it with nothing over it: (class, text) -> screen.
SIDE = [("cos-link", r"^z?Chief", "chief", "Chief of Staff"), ("nav-item", r"^Today", "today", "Today"),
        ("nav-item", r"^Inbox", "inbox", "Inbox"), ("nav-item", r"^Workers", "workers", "Workers"),
        ("nav-item", r"^Analytics", "analytics", "Analytics"), ("nav-item", r"^Settings", "looks", "Settings"),
        ("w-toggle", r"^z?Clerk", "watch", "Clerk’s chat"), ("conv-item", r"^Clerk's chat", "watch", "Clerk’s chat")]
NO_SIDE = {"add-worker", "give", "connections", "marketplace", "drive", "looks", "setup-welcome", "setup-pick", "setup-ready"}

# Each screen's own buttons: (class part or "", text pattern, extra test, screen, label).
OWN = {
    "today": [("btn", r"^Approve R-05", "inbox-approved", "Approve"), ("", r"^Open thread$", "inbox", "Open thread"),
              ("cap link", r"^All 2 workers", "workers", "All workers"), ("td-row", r"Clerk", "watch", "Clerk, working"), ("", r"^Open$", "analytics", "Open this week in Analytics")],
    "inbox": [("btn", r"^Approve R-05", "inbox-approved", "Approve"), ("ib-row", r"Morning brief", "brief", "Morning brief")],
    "inbox-approved": [("ib-row", r"Morning brief", "brief", "Morning brief")],
    "brief": [("ib-row", r"Expense check", "inbox-approved", "Expense check")],
    "workers": [("btn", r"^Add worker$", "add-worker", "Add worker"), ("wk-tile", r"Bookkeeper", "worker", "Bookkeeper")],
    "add-worker": [("btn", r"^Create worker$", "worker", "Create worker"), ("btn", r"^Cancel$", "workers", "Cancel")],
    "worker": [("btn", r"^Give a task$", "give", "Give a task"), ("", r"^Workers$", "workers", "Workers")],
    "give": [("btn", r"^Schedule$", "worker", "Schedule"), ("icon-btn", r"^$", "worker", "Close")],
    "analytics": [("pill", r"^Team$", "analytics-team", "Team"), ("", r"^See what$", "inbox", "See what is waiting on you")],
    "analytics-team": [("pill", r"^Overview$", "analytics", "Overview")],
    "connections": [("cx-tile", r"^Google Drive", "drive", "Google Drive"), ("btn", r"^Browse Marketplace$", "marketplace", "Browse Marketplace"),
                    ("nav-item", r"^Appearance$", "looks", "Appearance"), ("icon-btn", r"^$", "inbox", "Close settings")],
    "marketplace": [("cx-tile", r"^Google Drive", "drive", "Google Drive"), ("nav-item", r"^My connections$", "connections", "My connections"),
                    ("nav-item", r"^Appearance$", "looks", "Appearance"), ("icon-btn", r"^$", "inbox", "Close settings")],
    "drive": [("cx-x", r"^$", "connections", "Close")],
    "chief": [("btn", r"^Approve$", "chief-approved", "Approve")],
    "chief-approved": [("link-btn", r"^Open Workers$", "workers", "Open Workers")],
    "watch": [("btn", r"^Take over$", "take-over", "Take over")],
    "take-over": [("btn", r"^Hand back to Clerk$", "watch", "Hand back to Clerk")],
    "looks": [("nav-item", r"^Connections$", "connections", "Connections"), ("icon-btn", r"^$", "brief", "Close settings")],
    "setup-welcome": [("btn", r"^Set up my team$", "setup-pick", "Set up my team")],
    "setup-pick": [("cx-tile", r"ChatGPT", "setup-ready", "ChatGPT"), ("cx-tile", r"^CClaude", "setup-ready", "Claude"),
                   ("cx-tile", r"Gemini", "setup-ready", "Gemini"), ("btn", r"^Back$", "setup-welcome", "Back")],
    "setup-ready": [("btn", r"^Start$", "today", "Start"), ("btn", r"^Back$", "setup-pick", "Back")],
}
# Where a pattern matches more than one element: which one (give's close is its icon button at the panel's corner).
PICK = {("give", "Close"): lambda e: e["x"] > 780 and e["y"] > 200, **{(s, "Close settings"): lambda e: e["x"] > 1090 and e["y"] < 100 for s in ("connections", "marketplace", "looks")},
        ("worker", "Workers"): lambda e: e["x"] > 250}  # the page's breadcrumb, not the sidebar's Workers

def find(screen, cls, pat, label):
    els = [e for e in geo[SHOT[screen]]["all"] if cls in e["cls"] and re.search(pat, e["t"])]
    els = [e for e in els if PICK.get((screen, label), lambda e: True)(e)]
    if not els:
        sys.exit(f"{screen}: no {cls!r} {pat!r}")
    e = els[0]
    return {k: round(e[k], 1) for k in ("x", "y", "w", "h")}

screens = {}
for name in SHOT:
    hot = []
    for cls, pat, to, label in OWN.get(name, []):
        hot.append({**find(name, cls, pat, label), "to": to, "label": label})
    if name not in NO_SIDE:
        for cls, pat, to, label in SIDE:
            els = [e for e in geo[SHOT[name]]["all"] if cls in e["cls"] and re.search(pat, e["t"])]
            if els and to != name:
                e = els[0]
                hot.append({**{k: round(e[k], 1) for k in ("x", "y", "w", "h")}, "to": to, "label": label})
    screens[name] = hot

with open(OUT, "w") as f:
    f.write("// Generated by scripts/guild-screens.py from the shoot's geometry.json: do not edit.\n")
    f.write("// Each Guild Lab screen's real buttons, in window pixels (1240×800), and the screen each leads to.\n")
    f.write(f"export const GUILD_WINDOW = {{ w: 1240, h: 800 }};\nexport const GUILD_HOT = {json.dumps(screens, indent=1)};\n")
print(OUT, sum(len(v) for v in screens.values()), "areas")

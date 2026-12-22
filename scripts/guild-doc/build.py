#!/usr/bin/env python3
"""Builds Guild Lab's technical overview: scripts/guild-doc/out/guild-technical-overview.html, which print.mjs
turns into public/projects/guild/guild-technical-overview.pdf.

    python3 scripts/guild-doc/build.py && node scripts/guild-doc/print.mjs

Wireframes are drawn from the real page's layout (layout.json, from the shoot); facts were checked against
Guild Lab's source on 22 Dec 2026.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
import diagrams as D  # noqa: E402
from wire import el, wireframe  # noqa: E402

HERE = os.path.dirname(__file__)
OUT = os.path.join(HERE, "out")
os.makedirs(OUT, exist_ok=True)


def mark(screen, text, cls="", n=1, dx=-6, dy=-6, pick=None):
    r = el(screen, text, cls, pick or (lambda x: True))
    return (n, max(18, r["x"] + dx), max(18, r["y"] + dy))


def annotated(screen, title, marks, notes, caption):
    items = "".join(f"<li><b>{n}</b><span>{t}</span></li>" for n, t in notes)
    return f"""<figure class="wfig"><figcaption><span class="cap">{title}</span>{caption}</figcaption>
      <div class="wrow"><div class="wbox">{wireframe(screen, marks=marks)}</div><ol class="notes">{items}</ol></div></figure>"""


def flow(title, intro, steps):
    return f'<section class="flow"><h3>{title}</h3><p>{intro}</p>{D.wireflow(steps)}</section>'


sw = lambda x: True
first_switch = lambda x: True

WIREFRAMES = [
    annotated("today", "W1 · Today", [mark("today", "^zBookkeeperApproval", "td-paper", 1), mark("today", "^Approve R-05", "btn", 2, dx=-10),
                                       mark("today", "Clerk", "td-row", 3), mark("today", "^Your team ran", "td-week", 4, dy=16), mark("today", "^zChief", "cos-link", 5)],
              [(1, "The desk: what waits on you, one card at a time, newest first. Later puts one off."),
               (2, "Decide in place: Approve or Deny, or A and D on the keyboard."),
               (3, "Your team right now: working, waiting on you, stuck, free; one state per worker."),
               (4, "This week: task runs per day and their cost estimate. Every sentence here is computed, never written by a model."),
               (5, "The Chief of Staff, always at the top of the sidebar.")],
              "The first page: one decision, then you’re free."),
    annotated("inbox", "W2 · Inbox", [mark("inbox", "^Needs you", "pill", 1), mark("inbox", "Expense check", "ib-row", 2),
                                       mark("inbox", "^Approve R-05", "btn", 3, dx=-10), mark("inbox", "^Reply with your own answer", "btn", 4)],
              [(1, "Filters: Inbox, Needs you, Failed, Done, Archived."),
               (2, "A task’s conversation becomes mail once its worker writes in it. Ordinary chats never do."),
               (3, "An approval card, from the worker’s guild-inbox block: why, the risk, and its two answers."),
               (4, "Or answer in your own words; it goes back to the worker as your reply.")],
              "Every worker reports to one Inbox."),
    annotated("workers", "W3 · Workers", [mark("workers", "^Add worker$", "btn", 1), mark("workers", "Bookkeeper", "wk-tile", 2), mark("workers", "^New department$", "btn", 3)],
              [(1, "Add a worker yourself (a name and a one-line job), or ask Chief to propose one."),
               (2, "Each face is a worker: point at it to open its chat, start a new one or give it a task."),
               (3, "Departments group workers, on this page and in the sidebar.")],
              "Your team at a glance."),
    annotated("worker", "W4 · A worker’s page", [mark("worker", "^Give a task$", "btn", 1), mark("worker", "^The workspace's default", "dd-btn", 2),
                                                   mark("worker", "^$", "switch", 3, dx=-30), mark("worker", "^Open chat$", "btn", 4)],
              [(1, "Give a task: now, tonight, every weekday or at a time you pick."),
               (2, "Its model, or the workspace’s default; its voice and department."),
               (3, "Tools, one switch each: read files, write files, the web, a browser, commands. Commands ask before every run. Under each switch: which actions are allowed and which ask you first."),
               (4, "Open its chat, or start a new one.")],
              "Each worker gets only what you switch on."),
    annotated("give", "W5 · Give a task", [mark("give", "^Every weekday 9:00$", "pill", 1), mark("give", "^Schedule$", "btn", 2)],
              [(1, "When: Now, Tonight, Every weekday 9:00, or Pick a time… Each becomes an engine job (at a time, or a cron expression with your time zone)."),
               (2, "Schedule (or Run now). The result arrives in the Inbox.")],
              "A task is a scheduled job in the engine."),
    annotated("analytics", "W6 · Analytics", [mark("analytics", "^Team$", "pill", 1), mark("analytics", "^See day", "", 2), mark("analytics", "^See what$", "", 3), mark("analytics", "^Give to a worker$", "btn", 4)],
              [(1, "Overview, Team, then one tab per department. Team counts the same runs, worker by worker."),
               (2, "The selected day: what was done, what failed and why. See day opens its runs."),
               (3, "What waits on you, and the week’s estimated AI cost."),
               (4, "Hand a problem to a worker: you review the task before it is created.")],
              "Where the week’s work went, counted from the run log."),
    annotated("connections", "W7 · Settings · Connections", [mark("connections", "^Google Drive", "cx-tile", 1), mark("connections", "^Browse Marketplace$", "btn", 2), mark("connections", "^Connect a tool to a worker$", "btn", 3)],
              [(1, "Each tool says who has it. Drive here is Bookkeeper’s alone."),
               (2, "Marketplace: every tool Guild Lab knows, by kind, with the ones not available yet marked."),
               (3, "Connect a tool and choose its worker. Its sheet lists what it lets a worker do and what it never does, and disconnects in one click. Keys and sign-ins stay on this Mac, in Guild Lab’s engine.")],
              "You choose which workers can use each tool."),
    annotated("chief", "W8 · Chief of Staff", [mark("chief", "^Approve$", "btn", 1), mark("chief", "^Not now$", "btn", 2), mark("chief", "^Talk$", "btn", 3)],
              [(1, "Chief proposes a worker or a task as a card. Nothing is created until you click Approve."),
               (2, "Not now, or Reply to shape it."),
               (3, "Talk: a voice call with Chief. A voice never approves anything.")],
              "Chief runs your team; you decide."),
    annotated("watch", "W9 · A worker’s chat with Watch", [mark("watch", "^Take over$", "btn", 1), mark("watch", "^Stop$", "btn", 2)],
              [(1, "Watch the worker’s own browser live; Take over to click and type yourself, then hand it back."),
               (2, "Stop a reply at any time.")],
              "Workers browse in Guild Lab’s own browser."),
]

FLOWS = [
    flow("F1 · First run", "From opening Guild Lab to a working Chief of Staff, in about two minutes. A few steps between these (connect, pick a model, about you) are not drawn.",
         [("setup-welcome", "^Set up my team$", "btn", "Set up my team"), ("setup-pick", "ChatGPT", "cx-tile", "ChatGPT"),
          ("setup-ready", "^Start$", "btn", "Start"), ("today", None, "", "")]),
    flow("F2 · Hire a worker and give it work", "Make a worker yourself, check its tools, and schedule its first task.",
         [("workers", "^Add worker$", "btn", "Add worker"), ("add-worker", "^Create worker$", "btn", "Create worker"),
          ("worker", "^Give a task$", "btn", "Give a task"), ("give", None, "", "")]),
    flow("F3 · Approve what a worker asks", "The worker’s question reaches Today and the Inbox; your answer goes straight back.",
         [("today", "^Approve R-05", "btn", "Approve"), ("inbox-approved", "Morning brief", "ib-row", "Open"), ("brief", None, "", "")]),
    flow("F4 · Chief proposes a worker", "Ask Chief for help; it proposes, you approve, the worker exists.",
         [("chief", "^Approve$", "btn", "Approve"), ("chief-approved", "^Open Workers$", "link-btn", "Open Workers"), ("workers", None, "", "")]),
    flow("F5 · Give a connection", "Give Google Drive to one worker: only that worker can use it.",
         [("connections", "^Google Drive", "cx-tile", "Google Drive"), ("drive", None, "", ""), ]),
    flow("F6 · Watch and take over", "The worker waits while you have its browser.",
         [("watch", "^Take over$", "btn", "Take over"), ("take-over", "^Hand back to Clerk$", "btn", "Hand back"), ("watch", None, "", "")]),
]

CSS = open(os.path.join(HERE, "doc.css")).read()
BODY = open(os.path.join(HERE, "doc.html")).read()
page = BODY.format(
    css=CSS,
    architecture=D.architecture(),
    data_model=D.data_model(),
    sitemap=D.sitemap(),
    sequence=D.sequence(),
    wireframes="".join(f'<section class="wide wpage">{w}</section>' for w in WIREFRAMES),
    flows="".join(f'<section class="wide fpage">{"".join(g)}</section>' for g in (FLOWS[0:1], FLOWS[1:2], FLOWS[2:4], FLOWS[4:6])),
)
path = os.path.join(OUT, "guild-technical-overview.html")
open(path, "w").write(page)
print(path)

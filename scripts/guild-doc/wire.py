"""Low-fidelity wireframes of Guild Lab's screens, drawn from the real page's layout.

layout.json comes from the shoot (guild-intro-video tools/shoot/shoot-site.mjs, SITE_MODE=light): for each
1240×800 window, where every card, button, field, switch, face and line of text sits. The wireframe keeps
that geometry exactly and drops colour and imagery: headings and labels as text, body copy as grey bars.
"""
import html
import json
import os

HERE = os.path.dirname(__file__)
GEO = json.load(open(os.path.join(HERE, "layout.json")))
W, H = 1240, 800


def _mend_wraps(texts):
    """The shoot shares a wrapped text node's characters among its lines by each line's width, so a cut can land a
    character or two inside a word ("most of i" / "t."). For two lines of one node (same style, the second straight
    under the first), move the smaller piece of the cut word to the other line; each line keeps its drawn width."""
    for a, b in zip(texts, texts[1:]):
        sa, sb = a["s"], b["s"]
        same_node = (a["fs"], a["fw"], a["L"]) == (b["fs"], b["fw"], b["L"]) and abs(b["y"] - (a["y"] + a["h"])) < a["h"] * 0.5 and b["x"] <= a["x"] + 1
        if not (same_node and sa and sb and sa[-1].isalnum() and sb[0].isalnum() and " " in sa):
            continue
        head, tail = sa[sa.rindex(" ") + 1:], sb.split(" ", 1)[0]
        if min(len(head), len(tail)) > 3:
            continue
        if len(head) <= len(tail):
            a["s"], b["s"] = sa[: len(sa) - len(head)].rstrip(), head + sb
        else:
            a["s"], b["s"] = sa + tail, sb[len(tail):].lstrip()


for _g in GEO.values():
    if "wf" in _g:
        _mend_wraps(_g["wf"]["text"])
SHOT = {
    "today": "today", "inbox": "inbox-1", "inbox-approved": "inbox-1-done", "brief": "brief-2",
    "workers": "workers-2", "add-worker": "aw-filled-win", "worker": "bk-on", "give": "give-win",
    "analytics": "analytics", "connections": "cx", "drive": "cx-open", "chief": "chief-1", "chief-approved": "chief-2",
    "watch": "watch", "take-over": "watch-you", "looks": "look-site",
    "setup-welcome": "ob-welcome-win", "setup-pick": "ob-pick-win", "setup-ready": "ob-ready-win",
}
INK, MID, SOFT, LINE, BAR, FILL = "#1f2328", "#57606a", "#8c959f", "#c4c9d0", "#dfe3e8", "#f3f4f6"
ACCENT = "#d9480f"   # annotations and the flow's clicks: the only colour on the page
FONT = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif"
MONO = "'SF Mono', Menlo, monospace"
e = lambda s: html.escape(s, quote=True)


def el(screen, text, cls="", pick=lambda x: True):
    """The rect of a clickable element of a screen, by its text (as the site's hotspots find them)."""
    import re
    for x in GEO[SHOT[screen]]["all"]:
        if cls in x["cls"] and re.search(text, x["t"]) and pick(x):
            return x
    raise KeyError(f"{screen}: {text}")


def _fit(s, w, fs):
    n = max(1, int(w / (fs * 0.52)))
    return s if len(s) <= n else s[: max(1, n - 1)] + "…"


def _layer(wf, L):
    out = []
    boxes = sorted((b for b in wf["boxes"] if b["L"] == L), key=lambda b: -b["w"] * b["h"])
    for b in boxes:
        r = min(b["rad"], 14)
        fill = FILL if b.get("sel") else ("#fff" if L and b["w"] * b["h"] > 60000 else "none")
        out.append(f'<rect x="{b["x"]:.1f}" y="{b["y"]:.1f}" width="{b["w"]:.1f}" height="{b["h"]:.1f}" rx="{r}" fill="{fill}" stroke="{LINE}" stroke-width="1.2"/>')
    for t in (t for t in wf["text"] if t["L"] == L):
        fs = t["fs"]
        big = fs >= 16.5 or (t["fw"] >= 600 and fs >= 12.5)
        if t["caps"]:
            out.append(f'<text x="{t["x"]:.1f}" y="{t["y"] + t["h"] * 0.72:.1f}" font-family="{MONO}" font-size="{min(fs, 10)}" fill="{SOFT}" textLength="{t["w"]:.1f}" lengthAdjust="spacingAndGlyphs">{e(t["s"].upper())}</text>')
        elif big or t["link"] or t.get("short"):
            col = INK if big else MID
            if not t["s"].strip():
                continue
            deco = ' text-decoration="underline"' if t["link"] and not big else ""
            out.append(f'<text x="{t["x"]:.1f}" y="{t["y"] + t["h"] * 0.76:.1f}" font-family="{FONT}" font-size="{fs}" font-weight="{min(t["fw"], 600)}" fill="{col}"{deco} xml:space="preserve" textLength="{t["w"]:.1f}" lengthAdjust="spacingAndGlyphs">{e(t["s"])}</text>')
        else:
            bh = max(3.0, fs * 0.5)
            out.append(f'<rect x="{t["x"]:.1f}" y="{t["y"] + (t["h"] - bh) / 2:.1f}" width="{t["w"]:.1f}" height="{bh:.1f}" rx="{bh / 2:.1f}" fill="{BAR}"/>')
    for f in (f for f in wf["faces"] if f["L"] == L):
        cx, cy, r = f["x"] + f["w"] / 2, f["y"] + f["h"] / 2, min(f["w"], f["h"]) / 2
        d = r * 0.28
        out.append(f'<rect x="{f["x"]:.1f}" y="{f["y"]:.1f}" width="{f["w"]:.1f}" height="{f["h"]:.1f}" rx="{r * 0.45:.1f}" fill="{FILL}" stroke="{SOFT}" stroke-width="1"/>'
                   f'<circle cx="{cx - d:.1f}" cy="{cy - r * 0.05:.1f}" r="{max(1.2, r * 0.1):.1f}" fill="{MID}"/><circle cx="{cx + d:.1f}" cy="{cy - r * 0.05:.1f}" r="{max(1.2, r * 0.1):.1f}" fill="{MID}"/>')
    for i in (i for i in wf["inputs"] if i["L"] == L):
        out.append(f'<rect x="{i["x"]:.1f}" y="{i["y"]:.1f}" width="{i["w"]:.1f}" height="{i["h"]:.1f}" rx="6" fill="#fff" stroke="{SOFT}" stroke-width="1"/>')
        if i["t"]:
            out.append(f'<text x="{i["x"] + 10:.1f}" y="{i["y"] + min(i["h"], 34) * 0.62:.1f}" font-family="{FONT}" font-size="12.5" fill="{SOFT if i["ph"] else INK}">{e(_fit(i["t"], i["w"] - 16, 12.5))}</text>')
    for s in (s for s in wf["switches"] if s["L"] == L):
        r = s["h"] / 2
        kx = s["x"] + s["w"] - r if s["on"] else s["x"] + r
        out.append(f'<rect x="{s["x"]:.1f}" y="{s["y"]:.1f}" width="{s["w"]:.1f}" height="{s["h"]:.1f}" rx="{r:.1f}" fill="{MID if s["on"] else "#fff"}" stroke="{MID}" stroke-width="1"/>'
                   f'<circle cx="{kx:.1f}" cy="{s["y"] + r:.1f}" r="{r - 3:.1f}" fill="{"#fff" if s["on"] else SOFT}"/>')
    for b in (b for b in wf["btns"] if b["L"] == L):
        pri = b["pri"]
        fill = INK if pri else (FILL if b["on"] else "#fff")
        r = min(b["rad"], b["h"] / 2, 10)
        out.append(f'<rect x="{b["x"]:.1f}" y="{b["y"]:.1f}" width="{b["w"]:.1f}" height="{b["h"]:.1f}" rx="{r:.1f}" fill="{fill}" stroke="{INK if pri else SOFT}" stroke-width="1"/>')
        if b["t"] and b["w"] > 24:
            fs = 11.5 if b["h"] >= 24 else 10
            out.append(f'<text x="{b["x"] + b["w"] / 2:.1f}" y="{b["y"] + b["h"] / 2 + fs * 0.36:.1f}" text-anchor="middle" font-family="{FONT}" font-size="{fs}" font-weight="500" fill="{"#fff" if pri else INK}">{e(_fit(b["t"], b["w"] - 8, fs))}</text>')
    return out


def wireframe(screen, *, marks=(), click=None, width="100%", frame=True):
    """One screen as an SVG. marks: [(n, x, y)] numbered callouts; click: an element rect to ring (a flow's action)."""
    wf = GEO[SHOT[screen]]["wf"]
    parts = [f'<svg class="wf" viewBox="0 0 {W} {H}" width="{width}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{e(screen)} wireframe">',
             f'<rect width="{W}" height="{H}" fill="#fff"/>']
    parts += _layer(wf, 0)
    for layer in (1, 2):  # a dialog over the page, and a sheet over the dialog
        if any(x["L"] == layer for k in ("boxes", "btns", "text") for x in wf[k]):
            parts.append(f'<rect width="{W}" height="{H}" fill="#0b1220" fill-opacity=".07"/>')
            parts += _layer(wf, layer)
    if click:
        c = click
        parts.append(f'<rect x="{c["x"] - 5:.1f}" y="{c["y"] - 5:.1f}" width="{c["w"] + 10:.1f}" height="{c["h"] + 10:.1f}" rx="10" fill="{ACCENT}" fill-opacity=".1" stroke="{ACCENT}" stroke-width="3.5"/>')
    for n, x, y in marks:
        parts.append(f'<circle cx="{x}" cy="{y}" r="17" fill="{ACCENT}"/><text x="{x}" y="{y + 7}" text-anchor="middle" font-family="{FONT}" font-size="19" font-weight="700" fill="#fff">{n}</text>')
    if frame:
        parts.append(f'<rect x=".75" y=".75" width="{W - 1.5}" height="{H - 1.5}" fill="none" stroke="{SOFT}" stroke-width="1.5"/>')
    parts.append("</svg>")
    return "".join(parts)

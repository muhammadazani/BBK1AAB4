"""Port the step-through players of the W12 micro-lesson pages to the site.

Source: PEKAN 12-MAZ/W12-MICRO/W12?-D??-ID.html (Moodle-pasteable, light only).
Output: assets/w12/<page>.js, one file per page. Each file injects that page's
players into mount points <div id="<player-id>-mount" class="w12-anim"></div>
and then runs the page's own player script.

Changes from the Moodle version:
- every hex colour becomes a CSS variable (--w12-RRGGBB), defined for light
  and dark mode in styles.css, so the players follow the site's theme;
- Google Sans / Roboto Mono are dropped, so the site's fonts are used;
- the Google Fonts <link> is not injected.

Usage: python3 tools/port_w12_players.py "<path to W12-MICRO>"
"""
import json
import pathlib
import re
import sys

PAGES = ["W12A-D03", "W12A-D07", "W12A-D10", "W12A-D14", "W12B-D02", "W12B-D08", "W12B-D13"]

src = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).resolve().parent.parent / "assets" / "w12"
out.mkdir(parents=True, exist_ok=True)

SANS = "'Google Sans',system-ui,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif"
SANS_SHORT = "'Google Sans',system-ui,sans-serif"


def theme(text):
    # the primary button keeps white text on its purple gradient in both modes
    text = text.replace("color:#FFFFFF;box-shadow:inset", "color:#fff;box-shadow:inset")
    text = text.replace(SANS, "inherit").replace(SANS_SHORT, "inherit")
    text = text.replace("'Roboto Mono',", "")
    return re.sub(r"#([0-9A-Fa-f]{6})\b", lambda m: "var(--w12-%s)" % m.group(1).upper(), text)


def player_roots(html):
    """Return [(player_id, root_html)] for every player root in the page."""
    roots = []
    for m in re.finditer(r'<div class="(w12-[ab]\d\d-id)" data-p="(\w+)" id="([^"]+)">', html):
        start, depth, i = m.start(), 0, m.start()
        tag = re.compile(r"<(/?)div\b[^>]*>")
        for t in tag.finditer(html, start):
            depth += -1 if t.group(1) else 1
            if depth == 0:
                i = t.end()
                break
        roots.append((m.group(3), html[start:i]))
    return roots


for page in PAGES:
    html = (src / f"{page}-ID.html").read_text()
    found = re.search(r"<script>(.*?)</script>", html, re.S)
    assert found, f"{page}: no <script>"
    script = found.group(1)
    script = re.sub(r'if \(!document\.getElementById\("w12-pm-font"\)\).*?\n', "", script)
    roots = player_roots(html)
    inject = {pid: theme(root) for pid, root in roots}
    js = (
        f"/* W12 player, ported from {page}-ID.html (W12 micro lesson) by tools/port_w12_players.py. */\n"
        "(function(){\n"
        f"var ROOTS = {json.dumps(inject, ensure_ascii=False)};\n"
        "for (var id in ROOTS) { var m = document.getElementById(id + '-mount');"
        " if (m && !m.childElementCount) m.innerHTML = ROOTS[id]; }\n"
        "})();\n" + theme(script)
    )
    (out / f"{page.lower()}.js").write_text(js)
    print(page, [pid for pid, _ in roots])

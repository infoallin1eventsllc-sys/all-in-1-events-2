#!/usr/bin/env python3
"""Build the "their websites today" page Otis approved (9 Dec 2026).

One scrollable phone screen per business with the verdict, the reason, and an
"Open their site" button. Publish the output folder as an Artifact (index.html
plus the s/*.jpg files).

Usage:
  python3 current_sites.py sites.json OUT_DIR

sites.json:
  {"title": "Friday's five: their websites today",
   "sites": [
     {"name": "Texas Tradition", "url": "https://www.katytexastradition.com/",
      "verdict": "update",            # "update" (needs an update) or "good"
      "why": "The to-go number is below the first screen ... So: a new website, an ad and a card.",
      "shot": "/path/to/full-page-phone-screenshot.png"},   # null when no honest picture exists
     ...]}

The screenshot must be the whole page at phone width (390 or 360 px), as a
phone shows it. If a screenshot service breaks the layout (it happens with some
Wix sites), set "shot" to null: the page then says so and offers the link.
Never show a broken picture of a business's site.
"""
import html, json, os, re, subprocess, sys

PAGE = """<title>Their Current Websites</title>
<meta name="claude:search" content="Prospects' current websites, each shown as a scrollable phone screen with a link to open the live site and the verdict on whether it needs a new website.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light dark;--bg:light-dark(#f4f3ef,#121314);--panel:light-dark(#ffffff,#1b1c1e);--ink:light-dark(#141414,#f2efe8);--soft:light-dark(#5b5b58,#a9a69e);--line:light-dark(#dedbd3,#2c2d30);--acc:#ff5a1f}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:500 16px/1.55 "Familjen Grotesk",system-ui,sans-serif;overflow-x:clip}
.top{padding:clamp(22px,3vw,40px) max(5vw,16px) 10px}
h1{font:700 clamp(30px,4vw,46px)/1.05 "Familjen Grotesk",sans-serif;letter-spacing:-.02em;margin:0 0 10px}
.lede{max-width:760px;color:var(--soft);margin:0}
.row{display:flex;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;padding:22px max(5vw,16px) 40px;scroll-padding-inline:max(5vw,16px)}
.site{flex:0 0 auto;width:300px;scroll-snap-align:start}
.site h2{font:700 21px/1.15 "Familjen Grotesk",sans-serif;margin:0 0 4px}
.v{display:inline-block;font-size:13px;font-weight:700;padding:4px 9px;border-radius:6px;border:1px solid var(--line);background:var(--panel);margin-bottom:8px}
.v.up{border-color:var(--acc);color:var(--acc)}
.why{font-size:14px;color:var(--soft);margin:0 0 12px;min-height:118px}
.phone{height:600px;border:8px solid #111;border-radius:34px;overflow:hidden;background:#fff}
.phone .scr{height:100%;overflow-y:auto;scrollbar-width:thin}
.phone img{display:block;width:100%}
.phone .none{height:100%;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:24px;color:#333;text-align:center;font-size:15px;background:#f6f1fa}
.open{display:flex;align-items:center;justify-content:center;margin-top:12px;min-height:46px;border-radius:999px;background:var(--ink);color:var(--bg);font-weight:700;text-decoration:none}
.hint{font-size:13px;color:var(--soft);text-align:center;margin-top:6px}
</style>
<div class="top">
<h1>__TITLE__</h1>
<p class="lede">Each phone below is their site as it looks on a phone today. Scroll inside a phone to see the whole page, or tap the button to open the live site.</p>
</div>
<main class="row">
__SITES__
</main>
"""

NONE = ('<div class="none"><b>No picture for this one</b><span>Screenshot services do not show this '
        'site the way a phone does, so there is no honest picture of it.</span><span>Tap the button '
        'below to see it on your phone.</span></div>')


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:40] or "site"


def main(src, out):
    cfg = json.load(open(src))
    os.makedirs(os.path.join(out, "s"), exist_ok=True)
    e = html.escape
    parts = []
    for s in cfg["sites"]:
        up = s.get("verdict") == "update"
        badge = "Needs an update" if up else "Good site"
        if s.get("shot"):
            name = slug(s["name"]) + ".jpg"
            subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", s["shot"],
                            "-vf", "scale='min(390,iw)':-2", "-q:v", "5", os.path.join(out, "s", name)],
                           check=True)
            phone = f'<div class="scr"><img src="s/{name}" alt="{e(s["name"])} website on a phone" loading="lazy"></div>'
        else:
            phone = NONE
        host = re.sub(r"^https?://(www\.)?", "", s["url"]).rstrip("/")
        parts.append(
            f'<section class="site"><h2>{e(s["name"])}</h2><span class="v{" up" if up else ""}">{badge}</span>'
            f'<p class="why">{e(s["why"])}</p><div class="phone">{phone}</div>'
            f'<a class="open" href="{e(s["url"])}" target="_blank" rel="noopener">Open their site</a>'
            f'<p class="hint">{e(host)}</p></section>')
    page = PAGE.replace("__TITLE__", e(cfg.get("title", "Their websites today"))).replace("__SITES__", "\n".join(parts))
    open(os.path.join(out, "index.html"), "w").write(page)
    print(f"{len(parts)} sites -> {out}/index.html; publish with files s/*.jpg")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])

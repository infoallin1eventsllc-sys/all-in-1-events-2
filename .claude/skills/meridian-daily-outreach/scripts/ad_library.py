#!/usr/bin/env python3
"""Read a saved Meta Ad Library search and list the longest-running ads.

Use (12 Dec 2026, from Otis's reel review: "their longest-running ads show you
what converts"):

  1. Run the Firecrawl Alexandria capability
       {"provider":"adyntel","capability":"meta-ads/library/search",
        "options":{"keyword":"<trade> <city>","country_code":"US"}}
     (about 5 Firecrawl credits a page; count them in meta/status credits_used).
     The result is large, so the tool saves it to a file.
  2. python3 -I ad_library.py <saved-file.json> [--min-days 30] [--top 12]

Prints days running, page, format, call to action and the opening of the ad
text. Use only the idea (hook, format, angle). Never copy their footage, photos,
music or words into a sample: the rights rule in meridian-design-playbook.
"""
import argparse
import datetime as dt
import json


def flat(results):
    out = []
    for r in results or []:
        out.extend(r if isinstance(r, list) else [r])
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--min-days", type=int, default=0)
    ap.add_argument("--top", type=int, default=12)
    a = ap.parse_args()

    d = json.load(open(a.path))
    call = d["data"]["alexandria"][0]
    data = call.get("data") or {}
    ads = flat(data.get("results"))
    now = dt.datetime.now()
    rows = []
    for x in ads:
        try:
            days = (now - dt.datetime.fromtimestamp(int(x.get("start_date")))).days
        except (TypeError, ValueError):
            days = -1
        s = x.get("snapshot") or {}
        body = s.get("body")
        body = body.get("text") if isinstance(body, dict) else body
        rows.append((days, x.get("page_name") or "", s.get("display_format") or "",
                     s.get("cta_text") or "", " ".join(str(body or "").split())[:160]))
    rows = [r for r in rows if r[0] >= a.min_days]
    rows.sort(key=lambda r: -r[0])
    print(f"{len(ads)} ads on this page; showing the longest running")
    for days, page, fmt, cta, body in rows[: a.top]:
        print(f"{days:>4} days | {page[:34]:<34} | {fmt:<6} | {cta[:16]:<16} | {body}")


if __name__ == "__main__":
    main()

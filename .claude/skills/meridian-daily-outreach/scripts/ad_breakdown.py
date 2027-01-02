#!/usr/bin/env python3
"""Break a video ad into its scenes: every cut, how long each scene lasts, a picture of each.

Use (2 Jan 2027, from a TikTok Otis sent about PySceneDetect; his "Add breakdown tool"):

  python3 ad_breakdown.py <ad.mp4> <out-folder> [--sensitivity 27]

Writes to <out-folder>:
  scenes.jpg   a numbered picture of each scene, with its start time and length (a scene
               over 6 seconds gets a few). Look at this.
  scenes.json  the same as data, with the pacing numbers printed below.

It measures pacing and structure only. It does not read the words, and it does not say
whether the ad works: days running (ad_library.py) is the clue for that.
Lower --sensitivity (for example 18) when soft fades are missed; raise it (35) when fast
motion inside one shot is counted as a cut. Look at scenes.jpg before trusting the count.

Rights rule (meridian-design-playbook): take pacing and structure. Never their footage,
pictures, music or words. Keep their video in the scratch folder, never in git.

PySceneDetect is free (BSD-3-Clause). It installs itself once into ~/.cache/meridian-ad-breakdown.
"""
import argparse
import json
import os
import pathlib
import subprocess
import sys
import venv

HOME = pathlib.Path.home() / ".cache" / "meridian-ad-breakdown"
PY = HOME / "bin" / "python"


def ready():
    """Run again inside the tool's own environment, making it the first time."""
    if pathlib.Path(sys.prefix).resolve() == HOME.resolve():
        return
    works = PY.exists() and subprocess.run(
        [str(PY), "-I", "-c", "import scenedetect, cv2, numpy"], capture_output=True
    ).returncode == 0
    if not works:
        print("Setting up the scene tool (first time only)...", flush=True)
        venv.create(HOME, with_pip=True, clear=True)
        subprocess.run(
            [str(PY), "-m", "pip", "-q", "--disable-pip-version-check", "install", "scenedetect==0.7.4"],
            check=True,
        )
    os.execv(str(PY), [str(PY), "-I", str(pathlib.Path(__file__).resolve()), *sys.argv[1:]])


def main():
    ap = argparse.ArgumentParser(description="Break a video ad into its scenes.")
    ap.add_argument("video")
    ap.add_argument("out")
    ap.add_argument("--sensitivity", type=float, default=27.0)
    a = ap.parse_args()
    if not os.path.isfile(a.video):
        sys.exit(f"No such video: {a.video}")
    ready()

    import cv2
    import numpy as np
    from scenedetect import ContentDetector, detect

    cap = cv2.VideoCapture(a.video)
    fps = cap.get(cv2.CAP_PROP_FPS) or 0
    frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    if not cap.isOpened() or fps <= 0 or frames <= 0:
        sys.exit("That file could not be read as a video.")

    found = detect(a.video, ContentDetector(threshold=a.sensitivity), start_in_scene=True)
    shots = []
    for n, (start, end) in enumerate(found, 1):
        s, e = start.seconds, end.seconds
        shots.append({"scene": n, "start": round(s, 2), "end": round(e, 2), "seconds": round(e - s, 2)})
    if not shots:
        sys.exit("No scenes were found.")

    total = shots[-1]["end"]
    cuts = [x["start"] for x in shots[1:]]
    lengths = [x["seconds"] for x in shots]
    pacing = {
        "length": round(total, 1),
        "scenes": len(shots),
        "average_scene": round(total / len(shots), 1),
        "first_cut_at": cuts[0] if cuts else None,
        "cuts_in_first_3_seconds": sum(c <= 3 for c in cuts),
        "shortest_scene": min(lengths),
        "longest_scene": max(lengths),
        "last_scene": lengths[-1],
    }

    wide, tiles = 220, []
    # One picture per scene. A scene over 6 seconds gets more, so an ad that glides along
    # without hard cuts can still be read.
    views = []
    for x in shots:
        k = min(10, 1 + int(x["seconds"] // 6))
        views += [(x, i, x["start"] + x["seconds"] * (i + 0.5) / k) for i in range(k)]
    for x, i, at in views:
        cap.set(cv2.CAP_PROP_POS_FRAMES, min(frames - 1, int(at * fps)))
        good, img = cap.read()
        if not good:
            img = np.zeros((int(wide * 16 / 9), wide, 3), np.uint8)
        img = cv2.resize(img, (wide, max(1, round(img.shape[0] * wide / img.shape[1]))), interpolation=cv2.INTER_AREA)
        bar = np.full((34, wide, 3), 255, np.uint8)
        label = f"{x['scene']}  same scene, {at:.1f}s" if i else f"{x['scene']}  at {x['start']:.1f}s  for {x['seconds']:.1f}s"
        cv2.putText(bar, label, (8, 23),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.5, (42, 23, 15), 1, cv2.LINE_AA)
        tiles.append(np.vstack([bar, img]))
    cap.release()

    across, gap = min(7, len(tiles)), 10
    h = max(t.shape[0] for t in tiles)
    rows = -(-len(tiles) // across)
    sheet = np.full((rows * (h + gap) + gap, across * (wide + gap) + gap, 3), 225, np.uint8)
    for i, t in enumerate(tiles):
        y, x = gap + (i // across) * (h + gap), gap + (i % across) * (wide + gap)
        sheet[y:y + t.shape[0], x:x + wide] = t

    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(out / "scenes.jpg"), sheet, [cv2.IMWRITE_JPEG_QUALITY, 88])
    (out / "scenes.json").write_text(json.dumps({"pacing": pacing, "scenes": shots}, indent=2) + "\n")

    many = lambda n, word: f"{n} {word}" + ("" if n == 1 else "s")
    print(f"{pacing['length']} seconds, {many(len(shots), 'scene')}, {pacing['average_scene']} seconds each on average")
    if cuts:
        print(f"First cut at {cuts[0]} s; {many(pacing['cuts_in_first_3_seconds'], 'cut')} in the first 3 seconds")
    else:
        print("No cuts: one continuous shot (or only soft fades; try --sensitivity 18)")
    print(f"Shortest {min(lengths)} s, longest {max(lengths)} s, ending {lengths[-1]} s")
    print(f"Pictures: {out / 'scenes.jpg'}")


if __name__ == "__main__":
    main()

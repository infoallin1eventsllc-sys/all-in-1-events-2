#!/usr/bin/env bash
# Read a public Facebook reel (or another yt-dlp site) on Composio's cloud
# machine: prints author, length, views, post date and the full caption, and
# saves the MP4 to /tmp/video.mp4 for frames_ocr.sh.
#
#   bash /tmp/reel_read.sh "https://www.facebook.com/reel/<id>"
#
# Public content only. Facebook hides comments from signed-out readers, so
# they are not fetched. Worked for Facebook on 1 Dec 2026; Instagram untested.
set -euo pipefail
URL="$1"
pip install -q -U yt-dlp >/dev/null 2>&1
rm -rf /tmp/reel && mkdir -p /tmp/reel
yt-dlp --no-progress --write-info-json -o '/tmp/reel/video.%(ext)s' \
  -f 'best[ext=mp4]/best' "$URL" 2>&1 | tail -3
if [ -f /tmp/reel/video.mp4 ]; then cp /tmp/reel/video.mp4 /tmp/video.mp4; fi
python3 - <<'PY'
import json
d = json.load(open('/tmp/reel/video.info.json'))
print('AUTHOR:', d.get('uploader'), '| DURATION:', d.get('duration'),
      '| VIEWS:', d.get('view_count'), '| POSTED:', d.get('upload_date'))
print('CAPTION:')
print(d.get('description'))
PY

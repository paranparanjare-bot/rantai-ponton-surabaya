#!/usr/bin/env python3
"""Sinkronkan 15 upload publik terbaru channel YouTube ke assets/data/videos.json."""
import json
import struct
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

CHANNEL_ID = "UCeymMCPgxHne0QUXHERbhkA"
CHANNEL_URL = f"https://www.youtube.com/channel/{CHANNEL_ID}"
RSS_URL = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
OUTPUT = Path("assets/data/videos.json")
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; RantaiPontonVideoSync/1.0)"}
NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
    "media": "http://search.yahoo.com/mrss/",
}

def fetch(url):
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read()

def jpeg_size(data):
    if len(data) < 4 or data[:2] != b"\xff\xd8":
        return None
    pos = 2
    while pos + 9 < len(data):
        if data[pos] != 0xFF:
            pos += 1
            continue
        marker = data[pos + 1]
        if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
            height, width = struct.unpack(">HH", data[pos + 5:pos + 9])
            return width, height
        if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
            pos += 2
            continue
        length = struct.unpack(">H", data[pos + 2:pos + 4])[0]
        pos += 2 + length
    return None

def thumbnail(video_id):
    # oar2 adalah thumbnail vertikal asli Shorts/video portrait bila tersedia.
    for name in ("oar2.jpg", "maxresdefault.jpg", "hqdefault.jpg"):
        url = f"https://i.ytimg.com/vi/{video_id}/{name}"
        try:
            size = jpeg_size(fetch(url))
        except (urllib.error.URLError, TimeoutError):
            continue
        if size:
            width, height = size
            return url, width, height, height > width
    return f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg", 480, 360, False

def main():
    root = ET.fromstring(fetch(RSS_URL))
    videos = []
    for entry in root.findall("atom:entry", NS)[:15]:
        video_id = entry.findtext("yt:videoId", namespaces=NS)
        title = entry.findtext("atom:title", namespaces=NS)
        published = entry.findtext("atom:published", namespaces=NS)
        if not video_id or not title:
            continue
        thumb, width, height, vertical = thumbnail(video_id)
        videos.append({
            "id": video_id,
            "title": title,
            "published": published,
            "thumbnail": thumb,
            "thumbnailWidth": width,
            "thumbnailHeight": height,
            "vertical": vertical,
            "url": f"https://www.youtube.com/watch?v={video_id}",
        })
    if not videos:
        raise SystemExit("RSS YouTube tidak berisi video; file lama dipertahankan.")
    payload = {
        "channel": root.findtext("atom:title", namespaces=NS) or "rantai ponton",
        "channelId": CHANNEL_ID,
        "channelUrl": CHANNEL_URL,
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "videos": videos,
    }
    old = None
    if OUTPUT.exists():
        try:
            old = json.loads(OUTPUT.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            old = None
    # Jangan commit hanya karena timestamp berubah.
    if old and old.get("videos") == videos and old.get("channel") == payload["channel"]:
        print(f"Tidak ada perubahan: {len(videos)} video.")
        return
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Diperbarui: {len(videos)} video.")

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Collect requested public posts/captions; no trading or account I/O.

Run: uv run --with youtube-transcript-api python implementation-plan/tools/collect_delayed_sources.py
Single video: add --video VIDEO_ID --include-hindi
"""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo
import hashlib
import html
import json
import re
import argparse

ROOT = Path(__file__).resolve().parents[1] / 'delayed-ep' / 'sources' / 'stockbee'
RETRIEVED_ON = datetime.now(ZoneInfo('Asia/Kolkata')).date().isoformat()
POSTS = [
    ('SB01', 'https://stockbee.blogspot.com/2025/09/scans-irun-in-marketsurge-to-find.html'),
    ('SB02', 'https://stockbee.blogspot.com/2023/05/episodic-pivots-delayed-entry.html'),
    ('SB03', 'https://stockbee.blogspot.com/2024/05/delayed-reaction-episodic-pivots.html'),
    ('SB04', 'https://stockbee.blogspot.com/2025/08/updated-delayed-reactions-ep-watchlist.html'),
]


def get(url):
    with urlopen(Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=35) as response:
        return response.read(), response.headers.get_content_type()


def save(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n')


class Body(HTMLParser):
    def __init__(self):
        super().__init__()
        self.depth = 0
        self.text = []
        self.videos = []
        self.images = []
        self.anchor = None
        self.suppressed = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'div':
            if self.depth:
                self.depth += 1
            elif 'post-body' in a.get('class', '').split():
                self.depth = 1
        if not self.depth:
            return
        if tag in {'script', 'style'}:
            self.suppressed += 1
            return
        if tag == 'a':
            self.anchor = a.get('href')
        if tag == 'iframe':
            url = a.get('src', '')
            m = re.search(r'(?:youtube(?:-nocookie)?\.com/embed/|youtu\.be/)([A-Za-z0-9_-]{11})', url)
            if m:
                self.videos.append(m.group(1))
        if tag == 'img':
            self.images.append({'url': self.anchor or a.get('src'), 'preview_url': a.get('src'), 'alt': a.get('alt')})

    def handle_endtag(self, tag):
        if tag in {'script', 'style'} and self.suppressed:
            self.suppressed -= 1
        if tag == 'a':
            self.anchor = None
        if tag == 'div' and self.depth:
            self.depth -= 1

    def handle_data(self, value):
        if self.depth and not self.suppressed and value.strip():
            self.text.append(value.strip())


def timestamp(value):
    seconds = int(value)
    return f'{seconds//3600}:{seconds%3600//60:02}:{seconds%60:02}'


def collect_post(item):
    ident, url = item
    directory = ROOT / ident
    directory.mkdir(parents=True, exist_ok=True)
    record = {'id': ident, 'url': url, 'retrieved_on': RETRIEVED_ON, 'videos': [], 'images': []}
    try:
        raw, _ = get(url)
        page = raw.decode('utf-8')
        title = re.search(r'<title>(.*?)</title>', page, re.S)
        record['title'] = html.unescape(title.group(1)).strip() if title else None
        parser = Body()
        parser.feed(page)
        record['body_text'] = '\n'.join(parser.text)
        record['page_sha256_at_retrieval'] = hashlib.sha256(raw).hexdigest()
        record['videos'] = list(dict.fromkeys(parser.videos))
        for i, image in enumerate(parser.images, 1):
            result = dict(image)
            try:
                blob, mime = get(image['url'])
                suffix = {'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp'}.get(mime, '.bin')
                name = f'image-{i:02}{suffix}'
                (directory/name).write_bytes(blob)
                result.update(file=name, mime=mime, bytes=len(blob), sha256=hashlib.sha256(blob).hexdigest())
                original_url = re.sub(r'=w\d+-h\d+$', '=s0', image['url'])
                if original_url != image['url']:
                    original, _ = get(original_url)
                    original_name = f'image-{i:02}-original{suffix}'
                    (directory/original_name).write_bytes(original)
                    result.update(high_resolution_url=original_url, high_resolution_file=original_name,
                                  high_resolution_bytes=len(original), high_resolution_sha256=hashlib.sha256(original).hexdigest())
            except Exception as exc:
                result['error'] = f'{type(exc).__name__}: {exc}'
            record['images'].append(result)
        record['status'] = 'POST_RETRIEVED'
    except Exception as exc:
        record.update(status='POST_RETRIEVAL_FAILED', error=f'{type(exc).__name__}: {exc}')
    save(directory/'post.json', record)
    print(ident, record['status'], 'videos=', record['videos'], 'images=', len(record['images']), flush=True)
    return record


def collect_video(vid, include_hindi=False):
    from youtube_transcript_api import YouTubeTranscriptApi
    directory = ROOT/vid
    directory.mkdir(parents=True, exist_ok=True)
    record = {'id': vid, 'url': f'https://www.youtube.com/watch?v={vid}', 'retrieved_on': RETRIEVED_ON}
    try:
        meta, _ = get('https://www.youtube.com/oembed?' + urlencode({'url': record['url'], 'format': 'json'}))
        oembed = json.loads(meta)
        record.update(title=oembed.get('title'), channel=oembed.get('author_name'), channel_url=oembed.get('author_url'))
    except Exception as exc:
        record['metadata_error'] = f'{type(exc).__name__}: {exc}'
        # oEmbed may reject a public video whose embedding is disabled.
        # Read public metadata; do not bypass a non-public playback restriction.
        try:
            raw, _ = get(record['url'])
            match = re.search(r'ytInitialPlayerResponse\s*=\s*(\{.+?\});', raw.decode('utf-8'), re.S)
            if not match:
                raise ValueError('Public player metadata not found')
            player = json.loads(match.group(1))
            if player.get('playabilityStatus', {}).get('status') != 'OK':
                raise ValueError('Video is not publicly playable')
            details = player['videoDetails']
            record.update(title=details['title'], channel=details['author'], channel_id=details['channelId'],
                          channel_url='https://www.youtube.com/channel/'+details['channelId'],
                          duration_seconds=int(details['lengthSeconds']), description=details.get('shortDescription'),
                          metadata_source='public_watch_page_ytInitialPlayerResponse', playability='OK',
                          embeddable=player['playabilityStatus'].get('playableInEmbed'),
                          date_metadata=player.get('microformat', {}).get('playerMicroformatRenderer', {}))
        except Exception as fallback_exc:
            record['metadata_fallback_error'] = f'{type(fallback_exc).__name__}: {fallback_exc}'
    try:
        tracks = YouTubeTranscriptApi().list(vid)
        track = tracks.find_transcript(['en', 'en-US', 'en-IN', 'hi'])
        fetched = track.fetch()
        segments = fetched.to_raw_data()
        captions = {'video_id': vid, 'language': track.language_code, 'generated': track.is_generated,
                    'retrieved_on': RETRIEVED_ON, 'segments': segments}
        save(directory/'captions.json', captions)
        record.update(status='CAPTIONS_RETRIEVED', segment_count=len(segments), language=track.language_code,
                      generated=track.is_generated, last_caption_end=segments[-1]['start']+segments[-1]['duration'],
                      captions_sha256=hashlib.sha256((directory/'captions.json').read_bytes()).hexdigest())
        paragraphs = []
        for seg in segments:
            if not paragraphs or seg['start']-paragraphs[-1]['start'] >= 60:
                paragraphs.append({'start': seg['start'], 'text': []})
            paragraphs[-1]['text'].append(seg['text'].replace('\n', ' '))
        md = f'# {record.get("title", vid)} — retrieved captions\n\n'
        md += f'Source: [{vid}]({record["url"]}). Retrieved {RETRIEVED_ON}; '
        md += f'language {track.language_code}; automatic captions: {track.is_generated}. '
        md += 'Recognition errors remain; notes must distinguish speech, visuals and interpretation.\n\n'
        for p in paragraphs:
            md += f'**[{timestamp(p["start"])}]** ' + ' '.join(p['text']) + '\n\n'
        (directory/'transcript.md').write_text(md)
        if include_hindi and track.language_code != 'hi':
            try:
                hindi_track = tracks.find_transcript(['hi'])
                hindi_segments = hindi_track.fetch().to_raw_data()
                save(directory/'captions.hi.json', {'video_id': vid, 'language': 'hi',
                     'generated': hindi_track.is_generated, 'retrieved_on': RETRIEVED_ON, 'segments': hindi_segments})
                record.update(hindi_segment_count=len(hindi_segments),
                              hindi_caption_sha256=hashlib.sha256((directory/'captions.hi.json').read_bytes()).hexdigest())
                hindi_paragraphs = []
                for seg in hindi_segments:
                    if not hindi_paragraphs or seg['start']-hindi_paragraphs[-1]['start'] >= 60:
                        hindi_paragraphs.append({'start': seg['start'], 'text': []})
                    hindi_paragraphs[-1]['text'].append(seg['text'].replace('\n', ' '))
                hindi_md = f'# {record.get("title", vid)} — Hindi captions\n\n'
                hindi_md += f'Source: [{vid}]({record["url"]}). Retrieved {RETRIEVED_ON}; '
                hindi_md += f'automatic captions: {hindi_track.is_generated}. Provider track labels are not independent accuracy certification.\n\n'
                for paragraph in hindi_paragraphs:
                    hindi_md += f'**[{timestamp(paragraph["start"])}]** ' + ' '.join(paragraph['text']) + '\n\n'
                (directory/'transcript.hi.md').write_text(hindi_md)
            except Exception as hindi_exc:
                record['hindi_caption_error'] = f'{type(hindi_exc).__name__}: {hindi_exc}'
    except Exception as exc:
        record.update(status='CAPTION_RETRIEVAL_FAILED', error=f'{type(exc).__name__}: {exc}')
    save(directory/'video.json', record)
    print(vid, record['status'], record.get('segment_count'), flush=True)
    return record


def main():
    global ROOT
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--video', help='Collect one additional public YouTube video without re-fetching the four posts')
    parser.add_argument('--include-hindi', action='store_true', help='Also retrieve an available Hindi caption track')
    args = parser.parse_args()
    if args.video:
        if not re.fullmatch(r'[A-Za-z0-9_-]{11}', args.video):
            parser.error('--video requires an 11-character YouTube video ID')
        ROOT = ROOT.parent/'additional-videos'
        result = collect_video(args.video, include_hindi=args.include_hindi)
        return 0 if result['status'] == 'CAPTIONS_RETRIEVED' else 1
    ROOT.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=4) as pool:
        posts = list(pool.map(collect_post, POSTS))
    ids = sorted({vid for post in posts for vid in post['videos']})
    with ThreadPoolExecutor(max_workers=3) as pool:
        videos = list(pool.map(collect_video, ids))
    save(ROOT/'manifest.json', {'retrieved_on': RETRIEVED_ON, 'posts': posts, 'videos': videos})
    return 0


if __name__ == '__main__':
    raise SystemExit(main())

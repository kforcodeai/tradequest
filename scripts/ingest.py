"""Ingest a YouTube video into videos/<slug>/.

Usage (from the EP root):
  uv run --with youtube-transcript-api python -I scripts/ingest.py <video_id> <slug> [--groups 0-4,4-5,...] [--rebuild]

Writes:
  videos/<slug>/meta.json            title, channel, description, chapters
  videos/<slug>/transcript.raw.json  caption segments [{start, text}]
  videos/<slug>/transcript.<lang>.md full transcript, ~60s timestamped paragraphs, grouped by chapter
  videos/<slug>/parts/<lang>/partN.md transcript split into ~25-40 min parts (chapter-aligned)

--groups  explicit chapter-index ranges per part (end-exclusive), e.g. 0-4,4-5,5-6
--rebuild skip network; rebuild markdown/parts from existing meta.json + transcript.raw.json
"""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARA_SECONDS = 60
TARGET, MAX = 25 * 60, 40 * 60


def ts(s):
    s = int(s)
    return f"{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}"


def fetch_meta(vid):
    out = subprocess.run(["uvx", "-q", "yt-dlp", "--skip-download", "--dump-json",
                          f"https://www.youtube.com/watch?v={vid}"], capture_output=True, text=True, check=True).stdout
    m = json.loads(out)
    keep = ["id", "title", "channel", "channel_url", "upload_date", "duration", "duration_string",
            "webpage_url", "description", "chapters", "tags", "categories"]
    return {k: m.get(k) for k in keep}


def fetch_transcript(vid):
    from youtube_transcript_api import YouTubeTranscriptApi
    tl = YouTubeTranscriptApi().list(vid)
    avail = [(t.language_code, t.is_generated) for t in tl]
    print("available:", avail, file=sys.stderr)
    # prefer manual over generated; English then Hindi
    order = [("en", False), ("en-IN", False), ("hi", False), ("en", True), ("en-IN", True), ("hi", True)]
    chosen = None
    for lang, gen in order:
        for t in tl:
            if t.language_code == lang and t.is_generated == gen:
                chosen = t
                break
        if chosen:
            break
    chosen = chosen or next(iter(tl))
    print("using:", chosen.language_code, "generated" if chosen.is_generated else "manual", file=sys.stderr)
    segs = [{"start": s.start, "text": s.text.replace("\n", " ")} for s in chosen.fetch()]
    return chosen.language_code.split("-")[0], chosen.is_generated, segs


def build(slug, meta, tr, lang, generated, groups_arg=None):
    vdir = os.path.join(ROOT, "videos", slug)
    end = meta.get("duration") or (tr[-1]["start"] + 5)
    chap = [(int(c["start_time"]), c["title"]) for c in (meta.get("chapters") or [])] or [(0, "Full video")]

    def chap_of(t):
        i = 0
        for j, (s, _) in enumerate(chap):
            if t >= s:
                i = j
        return i

    paras, cur = [], None
    for seg in tr:
        c = chap_of(seg["start"])
        if cur is None or c != cur["c"] or seg["start"] - cur["t"] >= PARA_SECONDS:
            cur = {"c": c, "t": seg["start"], "txt": []}
            paras.append(cur)
        cur["txt"].append(seg["text"])

    head = [f"# {meta['title']}\n",
            f"- Source: {meta.get('webpage_url')}",
            f"- Channel: {meta.get('channel')} · Uploaded {meta['upload_date'][:4]}-{meta['upload_date'][4:6]}-{meta['upload_date'][6:]} · Duration {meta.get('duration_string')}",
            f"- Transcript: YouTube {'auto-generated' if generated else 'manual'} captions ({lang}). Expect recognition errors.\n"]
    body, last = [], -1
    for p in paras:
        if p["c"] != last:
            s, t = chap[p["c"]]
            body.append(f"\n## [{ts(s)}] {t}\n")
            last = p["c"]
        body.append(f"**[{ts(p['t'])}]** " + " ".join(p["txt"]) + "\n")
    open(os.path.join(vdir, f"transcript.{lang}.md"), "w").write("\n".join(head + body))

    # part grouping: list of (start_sec, end_sec) windows aligned to chapters, long chapters split by time
    chap_bounds = [(s, chap[i + 1][0] if i + 1 < len(chap) else end) for i, (s, _) in enumerate(chap)]
    if groups_arg:
        windows = []
        for g in groups_arg.split(","):
            a, b = map(int, g.split("-"))
            windows.append((chap_bounds[a][0], chap_bounds[b - 1][1]))
    else:
        windows, ws = [], None
        for s, e in chap_bounds:
            if e - s > MAX:  # split a long chapter
                if ws is not None:
                    windows.append((ws, s)); ws = None
                n = -(-(e - s) // (30 * 60))
                step = (e - s) / n
                windows += [(s + k * step, s + (k + 1) * step) for k in range(n)]
                continue
            if ws is None:
                ws = s
            if e - ws > MAX and ws < s:  # adding this chapter overflows: close before it
                windows.append((ws, s)); ws = s
            if e - ws >= TARGET:
                windows.append((ws, e)); ws = None
        if ws is not None:
            if windows and end - ws < 10 * 60:
                windows[-1] = (windows[-1][0], end)
            else:
                windows.append((ws, end))

    pdir = os.path.join(vdir, "parts", lang)
    os.makedirs(pdir, exist_ok=True)
    for f in os.listdir(pdir):
        if f.startswith("part"):
            os.remove(os.path.join(pdir, f))
    summary = []
    for i, (a, b) in enumerate(windows, 1):
        buf, last = [f"# Part {i} [{ts(a)}–{ts(b)}] — {meta['title']}\n"], -1
        for p in paras:
            if a <= p["t"] < b:
                if p["c"] != last:
                    s, t = chap[p["c"]]
                    buf.append(f"\n## CHAPTER [{ts(s)}] {t}\n")
                    last = p["c"]
                buf.append(f"[{ts(p['t'])}] " + " ".join(p["txt"]))
        open(os.path.join(pdir, f"part{i}.md"), "w").write("\n".join(buf))
        titles = sorted({chap[p["c"]][1] for p in paras if a <= p["t"] < b}, key=lambda x: [c[1] for c in chap].index(x))
        summary.append(f"part{i}: {ts(a)}–{ts(b)} ({(b - a) / 60:.0f} min, {sum(len(' '.join(p['txt'])) for p in paras if a <= p['t'] < b)} chars) :: " + " | ".join(titles))
    print("\n".join(summary))


def main():
    args = sys.argv[1:]
    vid, slug = args[0], args[1]
    groups = args[args.index("--groups") + 1] if "--groups" in args else None
    vdir = os.path.join(ROOT, "videos", slug)
    os.makedirs(vdir, exist_ok=True)
    if "--rebuild" in args:
        meta = json.load(open(os.path.join(vdir, "meta.json")))
        raw = json.load(open(os.path.join(vdir, "transcript.raw.json")))
        tr, lang, generated = raw if isinstance(raw, list) else raw["segments"], None, True
        if isinstance(raw, dict):
            lang, generated = raw["lang"], raw["generated"]
        lang = lang or "hi"
    else:
        meta = fetch_meta(vid)
        json.dump(meta, open(os.path.join(vdir, "meta.json"), "w"), ensure_ascii=False, indent=2)
        lang, generated, tr = fetch_transcript(vid)
        json.dump({"lang": lang, "generated": generated, "segments": tr},
                  open(os.path.join(vdir, "transcript.raw.json"), "w"), ensure_ascii=False, indent=0)
    print(meta["title"], "|", meta.get("channel"), "|", meta.get("duration_string"), "|", meta.get("upload_date"))
    for c in meta.get("chapters") or []:
        print(f"  {ts(c['start_time'])} {c['title']}")
    build(slug, meta, tr, lang, generated, groups)


if __name__ == "__main__":
    main()

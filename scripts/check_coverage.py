"""Check that every caption paragraph timestamp survives into the en-clean transcript.

Usage: python3 -I scripts/check_coverage.py [slug ...]   (default: all videos)
Reports per part: source paragraphs, missing timestamps, word ratio en-clean/source, notes R-rule count.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TS = re.compile(r"\[(\d+:\d{2}:\d{2})\]")


def main():
    vids = sys.argv[1:] or sorted(os.listdir(os.path.join(ROOT, "videos")))
    for slug in vids:
        vdir = os.path.join(ROOT, "videos", slug)
        src_lang = next(l for l in ("en", "hi") if os.path.isdir(os.path.join(vdir, "parts", l)))
        src_dir = os.path.join(vdir, "parts", src_lang)
        print(f"\n== {slug} (source: {src_lang}) ==")
        for f in sorted(os.listdir(src_dir), key=lambda x: int(re.sub(r"\D", "", x))):
            src = open(os.path.join(src_dir, f)).read()
            src_ts = [t for t in TS.findall(src)]
            # ignore chapter-heading timestamps; paragraph lines start with [h:mm:ss]
            src_para = [m for m in re.findall(r"^\[(\d+:\d{2}:\d{2})\]", src, re.M)]
            clean_p = os.path.join(vdir, "parts", "en-clean", f)
            notes_p = os.path.join(vdir, "notes", f)
            rules = len(re.findall(r"^- R\d+", open(notes_p).read(), re.M)) if os.path.exists(notes_p) else 0
            if not os.path.exists(clean_p):
                print(f"{f}: en-clean MISSING ({len(src_para)} source paragraphs) | rules={rules}")
                continue
            clean = open(clean_p).read()
            clean_ts = set(TS.findall(clean))
            missing = [t for t in src_para if t not in clean_ts]
            sw, cw = len(src.split()), len(clean.split())
            print(f"{f}: paras={len(src_para)} missing={len(missing)} {missing[:8]} | words src={sw} clean={cw} ratio={cw / max(sw, 1):.2f} | rules={rules}")


if __name__ == "__main__":
    main()

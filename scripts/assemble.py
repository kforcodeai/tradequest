"""Assemble per-video deliverables from the per-part notes.

Usage: python3 -I scripts/assemble.py [slug ...]   (default: all videos)

For each video:
  1. Makes rule IDs unique within the video: in notes/partN.md, R12 -> PN-R12 (idempotent).
  2. Writes notes.md: header, chapter index with YouTube deep links, overview.md (if present), then every part's notes in full.
  3. Writes open-questions.md: every part's "Unclear / needs the chart" section, with YouTube deep links.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def secs(ts):
    p = [int(x) for x in ts.split(":")]
    return p[0] * 3600 + p[1] * 60 + p[2] if len(p) == 3 else p[0] * 60 + p[1]


def ts(s):
    s = int(s)
    return f"{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}"


def part_files(d):
    return sorted([f for f in os.listdir(d) if re.fullmatch(r"part\d+\.md", f)], key=lambda x: int(re.sub(r"\D", "", x)))


def section(text, title_re):
    m = re.search(rf"^## {title_re}.*?$", text, re.M)
    if not m:
        return ""
    nxt = re.search(r"^## ", text[m.end():], re.M)
    return text[m.end(): m.end() + nxt.start()] if nxt else text[m.end():]


def main():
    slugs = sys.argv[1:] or sorted(os.listdir(os.path.join(ROOT, "videos")))
    for slug in slugs:
        vdir = os.path.join(ROOT, "videos", slug)
        meta = json.load(open(os.path.join(vdir, "meta.json")))
        url = meta["webpage_url"]
        link = lambda t: f"[{t}]({url}&t={secs(t)}s)"
        ndir = os.path.join(vdir, "notes")
        parts = part_files(ndir)

        # 1. unique rule IDs
        for f in parts:
            n = int(re.sub(r"\D", "", f))
            p = os.path.join(ndir, f)
            t = open(p).read()
            t2 = re.sub(r"(?<![\w-])R(\d+)\b", rf"P{n}-R\1", t)
            if t2 != t:
                open(p, "w").write(t2)

        # 2. notes.md
        texts = {f: open(os.path.join(ndir, f)).read() for f in parts}
        nrules = sum(len(re.findall(r"^- P\d+-R\d+", t, re.M)) for t in texts.values())
        out = [f"# {meta['title']} — Notes\n",
               f"- Source: {url} · {meta.get('channel')} · {meta['upload_date'][:4]}-{meta['upload_date'][4:6]}-{meta['upload_date'][6:]} · {meta.get('duration_string')}",
               f"- Built from `parts/en-clean/` (complete English transcript) · {len(parts)} parts · {nrules} atomic rules (IDs `P<part>-R<n>`)",
               "- Speakers and how they were identified: see `README.md` in this folder. Open questions and chart-dependent gaps: `open-questions.md`.\n",
               "## Chapter index\n", "| Time | Chapter | Part |", "|---|---|---|"]
        for f in parts:
            n = int(re.sub(r"\D", "", f))
            for m in re.finditer(r"^## \[(\d+:\d{2}:\d{2})\] (.+)$", texts[f], re.M):
                out.append(f"| {link(m.group(1))} | {m.group(2)} | [Part {n}](#part-{n}) |")
        ov = os.path.join(vdir, "overview.md")
        if os.path.exists(ov):
            out += ["", open(ov).read().strip(), ""]
        for f in parts:
            n = int(re.sub(r"\D", "", f))
            body = re.sub(r"^# Part \d+ (\[[^\]]+\]).*$", rf'<a id="part-{n}"></a>\n\n# Part {n} \1', texts[f].strip(), count=1, flags=re.M)
            out += ["\n---\n", body]
        open(os.path.join(vdir, "notes.md"), "w").write("\n".join(out) + "\n")

        # 3. open-questions.md
        oq = [f"# Open questions — {meta['title']}\n",
              "Garbled captions, unidentified names and chart-dependent points, collected from each part's notes. Timestamps link to the video.\n"]
        for f in parts:
            n = int(re.sub(r"\D", "", f))
            sec = section(texts[f], r"Unclear").strip()
            if sec:
                sec = re.sub(r"~(\d+:\d{2}:\d{2})", lambda m: "~" + link(m.group(1)), sec)
                oq += [f"\n## Part {n}\n", sec]
        inc = os.path.join(vdir, "inconsistencies.md")
        if os.path.exists(inc):
            oq.insert(2, open(inc).read().strip() + "\n")
        open(os.path.join(vdir, "open-questions.md"), "w").write("\n".join(oq) + "\n")
        print(f"{slug}: {len(parts)} parts, {nrules} rules -> notes.md, open-questions.md")


if __name__ == "__main__":
    main()

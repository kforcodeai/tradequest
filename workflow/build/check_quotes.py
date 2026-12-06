"""Advisory phrase search, not quote/claim verification.

Search normalised fragments of >=4 words within individual cleaned transcript
parts. A normalised match can differ in punctuation, brackets, numbers and case.
It does not verify speaker, cited source, timestamp, audio, or factual support.
--all shows near matches too. --strict fails on near/missing/unbalanced findings;
labels and nested quotes may be false positives requiring manual review.
"""
from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import dataclass
from pathlib import Path
import re


@dataclass
class Transcript:
    name: str
    text: str
    grams: set[str]


def norm(text: str) -> str:
    text = text.lower().replace("’", "'").replace("‘", "'")
    text = re.sub(r"\[[^\]]*\]", " ", text)
    text = re.sub(r"(\d)\s*[–-]\s*(\d)", r"\1 to \2", text)
    text = re.sub(r"[^a-z0-9₹%' ]+", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def fourgrams(words: list[str]) -> set[str]:
    return {" ".join(words[i:i + 4]) for i in range(len(words) - 3)}


def transcript(name: str, text: str) -> Transcript:
    text = re.sub(r"\[\d+:\d{2}(?::\d{2})?\]", " ", text)
    text = re.sub(r"\*\*[^*\n]{1,40}?:\*\*", " ", text)
    normal = norm(text)
    return Transcript(name, normal, fourgrams(normal.split()))


def classify(fragment: str, corpus: list[Transcript]) -> tuple[str, str, float]:
    normal = norm(fragment)
    words = normal.split()
    if len(words) < 4:
        return "short_skipped", "", 0.0
    for part in corpus:
        if f" {normal} " in f" {part.text} ":
            return "normalised_match", part.name, 1.0
    grams = fourgrams(words)
    scores = [(len(grams & part.grams) / len(grams), part.name) for part in corpus]
    score, name = max(scores, default=(0.0, ""))
    return ("near" if score >= 0.6 else "MISSING"), name, score


def quotes(line: str) -> tuple[list[str], bool]:
    parts = line.replace("“", '"').replace("”", '"').split('"')
    unbalanced = len(parts) % 2 == 0
    # Preserve complete pairs even when a final quote is unclosed.
    return parts[1:-1:2], unbalanced


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--all", action="store_true", help="also show near matches")
    parser.add_argument("--strict", action="store_true", help="fail on unresolved advisory findings")
    parser.add_argument("stages", nargs="*", help="stage filenames, e.g. stage-10.md")
    args = parser.parse_args(argv)
    build = Path(__file__).resolve().parent
    root = build.parents[1]
    corpus = [transcript(str(p.relative_to(root)), p.read_text(encoding="utf-8"))
              for p in sorted(root.glob("videos/*/parts/en-clean/part*.md"))]
    if not corpus:
        parser.error("no cleaned transcript parts found")
    files = [build / "stages" / p for p in args.stages] if args.stages else sorted((build / "stages").glob("stage-*.md"))
    if not files:
        parser.error("no stage files found")
    stats: Counter[str] = Counter()
    for path in files:
        if not path.is_file():
            parser.error(f"stage file not found: {path}")
        for line_number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            fragments, unbalanced = quotes(line)
            if unbalanced:
                stats["unbalanced_lines"] += 1
                print(f"{path.name}:{line_number}: UNBALANCED quotation marks; manual review")
            for quote in fragments:
                for fragment in re.split(r"…|\.\.\.", quote):
                    kind, part, score = classify(fragment, corpus)
                    stats[kind] += 1
                    if kind == "MISSING" or (args.all and kind == "near"):
                        print(f"{path.name}:{line_number}: {kind} {score:.0%}: {fragment.strip()[:100]}")
                        if kind == "near":
                            print(f"  closest part: {part}")
    print(f"Advisory counts: {dict(sorted(stats.items()))}")
    print("Normalised matches are not verbatim or attribution checks; near/missing findings require review.")
    return int(args.strict and any(stats[k] for k in ("near", "MISSING", "unbalanced_lines")))


if __name__ == "__main__":
    raise SystemExit(main())

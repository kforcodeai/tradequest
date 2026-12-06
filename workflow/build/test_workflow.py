"""Regression tests for invalid publications and evidence-checking limits."""
import contextlib
import importlib.util
import io
from pathlib import Path
import shutil
import sys
import tempfile
import unittest

BUILD = Path(__file__).resolve().parent
ROOT = BUILD.parents[1]


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module


assemble = load("ep_assemble", BUILD / "assemble.py")
quotes = load("ep_quotes", BUILD / "check_quotes.py")


class BuildTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix="ep-build-test-")
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name).resolve()
        for directory in ("workflow", "answers", "blogs", "videos", "guides"):
            shutil.copytree(ROOT / directory, self.root / directory,
                            ignore=shutil.ignore_patterns("__pycache__"))
        shutil.copy2(ROOT / "question-bank.md", self.root / "question-bank.md")
        self.stage = self.root / "workflow/build/stages/stage-00.md"

    def change(self, old, new):
        text = self.stage.read_text()
        self.assertIn(old, text)
        self.stage.write_text(text.replace(old, new, 1))

    def run_main(self, args):
        with contextlib.redirect_stdout(io.StringIO()):
            return assemble.main(args, self.root)

    def assert_invalid_without_writes(self, expected):
        outputs = [self.root / "workflow" / n for n in ("ep-workflow.md", "session-checklist.md")]
        before = {p: p.read_bytes() if p.exists() else None for p in outputs}
        result = assemble.build(self.root)
        self.assertTrue(any(expected in p for p in result.problems), result.problems)
        self.assertEqual(self.run_main(["--write"]), 1)
        self.assertEqual(before, {p: p.read_bytes() if p.exists() else None for p in outputs})

    def test_valid_build_and_stable_question_ids(self):
        result = assemble.build(self.root)
        self.assertEqual(result.problems, [])
        self.assertEqual(result.question_count, 236)
        text = result.documents[self.root / "workflow/ep-workflow.md"]
        self.assertIn('<a id="w10-14"></a>', text)

    def test_rebuild_is_deterministic_and_check_detects_drift(self):
        self.assertEqual(self.run_main(["--write"]), 0)
        self.assertEqual(self.run_main(["--check"]), 0)
        target = self.root / "workflow/ep-workflow.md"
        expected = target.read_bytes()
        self.assertEqual(self.run_main(["--write"]), 0)
        self.assertEqual(target.read_bytes(), expected)
        target.write_text(target.read_text() + "manual edit\n")
        self.assertEqual(self.run_main(["--check"]), 1)
        self.assertEqual(self.run_main([]), 0)  # lint deliberately ignores output drift

    def test_missing_stage_cannot_publish(self):
        self.stage.unlink()
        self.assert_invalid_without_writes("MISSING stage")

    def test_empty_stage_cannot_publish(self):
        self.stage.write_text("## S0. Empty\n")
        self.assert_invalid_without_writes("no questions")

    def test_duplicate_question_cannot_publish(self):
        self.change("**W0.2.", "**W0.1.")
        self.assert_invalid_without_writes("duplicate W0.1")

    def test_wrong_stage_number(self):
        self.change("**W0.1.", "**W99.1.")
        self.assert_invalid_without_writes("wrong stage number")

    def test_label_substring_is_not_a_label(self):
        self.change("*Taught.*", "*Not Taughtish.*")
        self.assert_invalid_without_writes("invalid or missing label")

    def test_missing_taught_by(self):
        self.change("**Taught by:**", "**Speaker:**")
        self.assert_invalid_without_writes("Taught by")

    def test_missing_card(self):
        self.change("### Stage card", "### Deleted card")
        self.assert_invalid_without_writes("Stage card")

    def test_dangling_workflow_reference(self):
        self.stage.write_text(self.stage.read_text() + "\nSee W99.1.\n")
        self.assert_invalid_without_writes("W99.1 not found")

    def test_dangling_answer_range(self):
        self.stage.write_text(self.stage.read_text() + "\nSee Q1005–Q1007.\n")
        self.assert_invalid_without_writes("Q1007 not found")

    def test_rule_range_checks_interior_ids(self):
        path = self.root / "videos/ep-masterclass/notes/part1.md"
        path.write_text(path.read_text().replace("- P1-R12:", "- removed-rule:"))
        self.stage.write_text(self.stage.read_text() + "\nMC P1-R11–R13.\n")
        self.assert_invalid_without_writes("MC P1-R12 not found")

    def test_source_context_is_respected(self):
        self.stage.write_text(self.stage.read_text() + "\nDD P7-R29.\n")
        self.assert_invalid_without_writes("DD P7-R29 not found")

    def test_blog_id_is_checked(self):
        self.stage.write_text(self.stage.read_text() + "\nQM-NONSENSE2026-R1.\n")
        self.assert_invalid_without_writes("blog reference QM-NONSENSE2026-R1")

    def test_blog_range_is_checked(self):
        self.stage.write_text(self.stage.read_text() + "\nQ-EP2021-R7–R9.\n")
        self.assert_invalid_without_writes("Q-EP2021-R9")

    def test_local_link_and_anchor_are_checked(self):
        self.stage.write_text(self.stage.read_text() + "\n[Broken](absent.md) [Bad anchor](ep-workflow.md#absent).\n")
        self.assert_invalid_without_writes("missing local link")
        self.assertTrue(any("missing anchor" in p for p in assemble.build(self.root).problems))

    def test_missing_placeholder(self):
        path = self.root / "workflow/build/head.md"
        path.write_text(path.read_text().replace("STAGE_INDEX_PLACEHOLDER", ""))
        self.assert_invalid_without_writes("STAGE_INDEX_PLACEHOLDER")

    def test_extra_stage_is_not_silently_ignored(self):
        (self.stage.parent / "stage-15.md").write_text("Unexpected")
        self.assert_invalid_without_writes("Unexpected stage")


class QuoteTests(unittest.TestCase):
    def test_normalised_match_is_not_named_verbatim(self):
        corpus = [quotes.transcript("part1", "[0:01:00] **Speaker:** Prices, can FALL very fast.")]
        self.assertEqual(quotes.classify("prices can fall very fast", corpus)[0], "normalised_match")

    def test_does_not_match_across_transcript_parts(self):
        corpus = [quotes.transcript("part1", "one two"), quotes.transcript("part2", "three four")]
        self.assertEqual(quotes.classify("one two three four", corpus)[0], "MISSING")

    def test_near_score_does_not_pool_unrelated_parts(self):
        corpus = [quotes.transcript("a", "one two three four"),
                  quotes.transcript("b", "two three four five")]
        self.assertEqual(quotes.classify("one two three four five", corpus)[0], "MISSING")

    def test_short_quotes_are_reported_as_skipped(self):
        self.assertEqual(quotes.classify("three short words", [])[0], "short_skipped")

    def test_unbalanced_line_preserves_completed_pairs(self):
        fragments, unbalanced = quotes.quotes('A "complete quoted phrase here" and "unclosed')
        self.assertTrue(unbalanced)
        self.assertEqual(fragments, ["complete quoted phrase here"])

    def test_complete_word_boundaries(self):
        corpus = [quotes.transcript("part1", "one two three fourfold")]
        self.assertEqual(quotes.classify("one two three four", corpus)[0], "MISSING")


if __name__ == "__main__":
    unittest.main()

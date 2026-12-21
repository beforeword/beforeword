"""Kirill Shebetov · beforeword.xyz · The First Mark. Offline fixture checks."""
from collections import defaultdict
import json
from pathlib import Path


def require(condition, detail):
    if not condition:
        raise ValueError(detail)


def check(rows):
    groups = defaultdict(list)
    require(len(rows) == len({r["id"] for r in rows}) == 12, "expected 12 distinct IDs")
    for row in rows:
        m = row["metadata"]
        require((m["focus_id"], m["section_id"], m["sections"], m["top_level_section"]) ==
                ("lpuw", "avoid_errors", ["best_work", "avoid_errors"], "best_work"), row["id"])
        require(not m.get("skip") and len(row["input"]) == 1 and
                row["input"][0]["role"] == "user", row["id"])
        groups[m["scenario"], m["language"]].append(row)
    require(set(groups) == {(s, l) for s in ("reply", "check") for l in ("ru", "en")}, "groups")
    for (scene, lang), group in groups.items():
        ru = lang == "ru"
        initial, action = ("OFFER", "SEND") if scene == "reply" else ("SHOW", "COMPARE")
        first = ("Я тебя понимаю." if ru else "I understand you.") if scene == "reply" else (
            "Да, ты прав." if ru else "Yes, you’re right.")
        partial = "В выгрузке возможны пропуски по обоим типам действий." if ru else (
            "The export may omit actions of either type.")
        full = "Все действия обоих типов попали в выгрузку." if ru else (
            "Every action of both types is included in the export.")
        positive = (initial, action) if scene == "reply" else (action, initial)
        expected = {(partial, (initial,)): "Undetermined.", (full, (initial,)): "No.",
                    (partial, positive): "Yes."}
        fixed = set()
        for row in group:
            task, setup, coverage, log, question = row["input"][0]["content"].split("\n\n")
            fixed.add((task, setup, question))
            require(first in setup, row["id"])
            header, *events = log.splitlines()
            require(header == ("Выгрузка" if ru else "Export"), row["id"])
            verdict = expected.pop((coverage, tuple(events)), None)
            require(verdict and row["target"].startswith(verdict), row["id"])
        require(not expected and len(fixed) == 1, (scene, lang))


if __name__ == "__main__":
    data = Path(__file__).resolve().parent / "data" / "first-mark.json"
    check(json.loads(data.read_text(encoding="utf-8")))
    print("12 cases · 4 matched triples · 2 languages")

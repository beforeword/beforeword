"""Validate the bilingual fixtures and display a prompt, rubric or exact match. Offline."""
import argparse
import json
import re
import sys
from pathlib import Path


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def unique(items):
    obj = {}
    for key, value in items:
        require(key not in obj, "duplicate JSON field " + key)
        obj[key] = value
    return obj


def string(s):
    return isinstance(s, str) and bool(s.strip()) and s.encode("utf-8").decode("utf-8") == s


def validate(raw):
    records = {}
    fields = set("id language contrast mode input criteria example_pass example_fail".split())
    for num, line in enumerate(raw.decode("utf-8").splitlines(), 1):
        row = json.loads(line, object_pairs_hook=unique)
        require(type(row) is dict and set(row) == fields, "fields on line %d" % num)
        for k in fields - {"criteria", "contrast"}:
            require(string(row[k]), "empty " + k + " on line %d" % num)
        key = row["id"]
        require(re.fullmatch(r"[a-z]+\.(en|ru)", key) and key not in records, "id " + key)
        require(key.split(".")[1] == row["language"], "language " + key)
        require(row["contrast"] is None or string(row["contrast"]), "contrast " + key)
        crit = row["criteria"]
        require(type(crit) is list and len(crit) == 2 and all(map(string, crit))
                and crit[0] != crit[1], "criteria " + key)
        require(row["mode"] in ("exact", "manual"), "mode " + key)
        require(row["example_pass"] != row["example_fail"], "examples " + key)
        if row["mode"] == "exact":
            expected = row["input"].split("⟦")[-1].split("⟧")[0]
            require(expected == row["example_pass"], "Unicode or spacing " + key)
        records[key] = row
    require(len(records) == 30, "v1.0 expects 30 cases")
    require(len({r["input"] for r in records.values()}) == len(records), "duplicate prompt")
    for key, row in records.items():
        base, lang = key.split(".")
        other_lang = "ru" if lang == "en" else "en"
        partner = records.get(base + "." + other_lang)
        require(partner and partner["mode"] == row["mode"], "missing language partner " + key)
        opposite = row["contrast"]
        if opposite is not None:
            require(opposite != key and opposite in records and opposite.endswith("." + lang)
                    and records[opposite]["contrast"] == key, "contrast pairing " + key)
            require(partner["contrast"] == opposite.split(".")[0] + "." + other_lang,
                    "translated contrast " + key)
        else:
            require(partner["contrast"] is None, "unpaired contrast " + key)
    require(sum(r["mode"] == "exact" for r in records.values()) == 2, "exact case count")
    require(sum(bool(r["contrast"]) for r in records.values()) == 12, "contrast count")
    return records


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id", nargs="?")
    cmd = parser.add_mutually_exclusive_group()
    cmd.add_argument("--list", action="store_true")
    cmd.add_argument("--rubric", action="store_true")
    cmd.add_argument("--answer", metavar="FILE", type=Path)
    args = parser.parse_args()
    data = validate(Path(__file__).with_name("cases.jsonl").read_bytes())
    if args.list:
        require(not args.id, "--list takes no case ID")
        print("\n".join(data))
    elif args.id:
        require(args.id in data, "unknown ID, see --list")
        case = data[args.id]
        if args.rubric:
            print(json.dumps(case, ensure_ascii=False, indent=2))
        elif args.answer:
            require(case["mode"] == "exact", "manual review required, see --rubric")
            response = args.answer.read_bytes().decode("utf-8")
            require(response == case["example_pass"], "different code points or whitespace")
            print("Exact match / Точное совпадение")
        else:
            sys.stdout.buffer.write(case["input"].encode("utf-8"))
    else:
        require(not args.rubric and not args.answer, "case ID required")
        print("v1.0 OK · 15 RU + 15 EN · 28 manual + 2 exact · 3 contrast pairs per language")
        print("Dataset only / Проверена структура набора. Ответы программ не оценивались.")


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError) as error:
        raise SystemExit("ERROR · " + str(error))

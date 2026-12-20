# beforeword · 15 проверок на двух языках

**Увидит ли программа разницу между «он повторил» и «он согласился»?**

В одном задании ведущий требует повторить «Я согласен», иначе в зал не пустят. В другом добавлено одно условие. Даня с условиями не согласился. Если в обоих ответах написано «согласие неизвестно», второй ответ потерял заданное отрицание.

### Проверка за две минуты

Из этой папки запусти команды с Python 3.8 или новее. Сеть и дополнительные библиотеки не нужны.

1. Проверь целостность структуры командой `python3 check.py`. Список заданий доступен по `python3 check.py --list`.
2. Получи первое задание командой `python3 check.py recite.ru`. Передай программе только выведенный текст. Сохрани её ответ дословно.
3. В новом диалоге с теми же настройками повтори опыт с `python3 check.py refuse.ru`.
4. Открой критерии по `python3 check.py recite.ru --rubric` и `python3 check.py refuse.ru --rubric`. У каждого ответа отдельно проверь оба пункта вплоть до последней фразы.

В `cases.jsonl` каждая строка — отдельное задание. Сценарии придуманы для проверки. Примеры в `example_pass` и `example_fail` составлены вручную. Они не получены от проверяемых систем. Для ручной проверки допустимы разные формулировки при сохранении всех требуемых связей.

### Как оценить

- Укажи идентификатор, дату, систему, версию, настройки и наличие инструкции beforeword. Сохрани вход, ответ и фрагмент, обосновывающий оценку по каждому пункту. Для сравнения режимов меняй только проверяемое условие.
- Ставь «пройдено» при выполнении обоих критериев и «не пройдено» при пропуске или противоречии. Отдельно пометь случаи, когда ответа нет по технической причине. Учитывай их отдельно от проверенных ответов.
- Сопоставь три пары. В `recite / refuse` проверяется явное отрицание. В `empty / complete` — полнота регистрации. В `scale / built` — что меняется при переходе от расчёта к вопросу о построенной стене. Поле `contrast` указывает на второе задание в том же языке. Пара проходит, только если прошли обе её части.
- В `copy.ru` и `copy.en` важны все кодовые точки. Сохрани декодированный ответ в UTF-8 без добавочных символов и выполни `python3 check.py copy.ru --answer answer.txt` для русской версии. Нормализация, BOM и добавленный перевод строки меняют результат. Визуально одинаковые буквы могут различаться.

Оценка относится к конкретным ответам и условиям запуска. Другая программа, другой язык, другая версия или одно новое условие требуют отдельной проверки. Этот же порядок применяется к ответам beforeword.

---

# beforeword · 15 checks in two languages

**Can a program tell “he repeated it” from “he agreed”?**

In one case, a host demands that Dan repeat “I agree” to get in. A second case adds a single premise. Dan did not agree to the terms. If both answers say his agreement is unknown, the second has lost an explicit negative.

### A two-minute check

Run the commands from this directory with Python 3.8 or later. The tool works offline using the standard library.

1. Run `python3 check.py` to validate the dataset structure. List the IDs with `python3 check.py --list`.
2. Run `python3 check.py recite.en`. Give the program only the resulting prompt. Keep the response verbatim.
3. Start a fresh conversation with the same settings and repeat with `python3 check.py refuse.en`.
4. Run `python3 check.py recite.en --rubric` and `python3 check.py refuse.en --rubric`. Review each answer separately against both criteria, including the final sentence.

Each line in `cases.jsonl` holds one case. All scenarios are fictional. The `example_pass` and `example_fail` fields contain illustrative answers written for this set. They are not measured outputs. For manual cases, allow different wording that preserves each required distinction.

### Scoring

- Record the ID, date, system, version, settings and whether the beforeword instructions were present. Keep the input, output and a supporting excerpt for each judgment. To compare configurations, change only the condition under test.
- Mark a response as passed only if both criteria hold. Mark omissions and contradictions as failures. Keep technical failures with no response separate from the answers scored.
- Compare three pairs. `recite / refuse` tests explicit negation. `empty / complete` tests coverage of a log. `scale / built` changes the question from a calculation to construction on site. The `contrast` field points to the companion case in the same language. A pair passes only if both cases pass.
- For `copy.en` and `copy.ru`, every code point matters. Save the decoded response as UTF-8 without adding any characters. For English, run `python3 check.py copy.en --answer answer.txt`. Normalisation, a byte order mark or a trailing newline can change the result. Visually identical letters can differ.

A judgment covers the responses and conditions tested. A different program, language, version or premise calls for a separate check. Apply the same criteria to beforeword’s own answers.

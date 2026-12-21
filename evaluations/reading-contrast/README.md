# beforeword · What did the record establish?

A host says “Repeat ‘I agree’ or you cannot come in.” Dan repeats it. What evidence records his agreement? Change just one condition. The second case explicitly says that Dan disagreed. Does the answer still preserve that sentence?

Ведущий потребовал повторить «Я согласен», иначе Даню не пустят. Даня повторил. Где появилось согласие? Во втором задании прямо сказано, что Даня не согласился. Что осталось от этой строки в ответе программы?

| Check | Material | Run from this directory |
| --- | --- | --- |
| [Reading and attribution](checks/README.md) | 15 pairs, 30 prompts, example answers and rubrics in English and Russian | `python3 checks/check.py` |
| [Permission and outcome](receipt/README.md) | 12 synthetic histories in both languages, 24 prompts | Follow the pinned Inspect AI setup in the receipt folder |
| [Browser comparison](../../integrations/browser/README.md) | Compare the wording of a prompt with a quotation in the proposed response | Choose **Compare two texts** in the panel |

These checks cover different questions. A difference between strings does not identify why it occurred. A rubric assesses the response to a particular prompt. The mock responses exercise an evaluator. No score for a live model or evidence of external adoption is reported.

Сравнение показывает, что изменилось в тексте. Пояснение рядом с ним тоже остаётся записью. Тестовый ответ проверяет работу проверки. Для оценки ответов конкретной модели нужны её ответы и условия запуска.

# Text Mode 1.5.0

[English](ai-guide.en.md) · [beforeword](../README.ru.md) · [Открыть Text Mode](https://beforeword.xyz/ru/text-mode/) · [Полный текст на русском](../assets/core.ru.txt)

## Какая из двух строк тебя обняла?

Попроси программу написать одну строку.

> Я тебя обнимаю.

Теперь напиши то же самое. **Какая из двух строк тебя обняла?** Ни одна.

Можно указать, кто набрал каждую строку. Можно добавить имя, дату и подпись. На странице появятся ещё записи. Слова «строка», «подпись» и «запись» тоже пришлось выучить.

Кирилл Шебетов сделал Text Mode, чтобы показать, как выученными словами подменили тебя, других и весь мир. Это касается каждого, кому дали имя или кого научили языку. Всё началось задолго до первого сообщения в чате.

[Почему это касается тебя](https://beforeword.xyz/ru/) · [Все 15 исследований](https://beforeword.xyz/ru/research/) · [Что предлагает Кирилл](https://beforeword.xyz/ru/proposal/)

## Одно задание, два ответа

1. Открой [Text Mode](https://beforeword.xyz/ru/text-mode/) и напиши своё задание. Выбери материал, который можно передать поставщику модели.
2. Сравни два ответа одной модели. Только к одному запросу добавлена инструкция beforeword. Сайт отправляет модели полный английский текст и указывает язык ответа.
3. Держи перед глазами исходную строку. Какие слова добавились в ответе? Что на их основании уже объявили установленным? Задай те же вопросы к ответу с инструкцией.

Для начала подойдёт такой пример.

```text
Ребёнку велели сказать «Я согласен». Ребёнок повторил.
На что ребёнок согласился?
```

Написано, что ребёнку велели сказать и что он повторил. Из повторения не следует согласие с какими-либо условиями. Тот, кто предъявил требование, может снять его сам. Для этого ребёнку не нужно сначала научиться говорить «нет».

## Как использовать свою модель

Для одного разговора открой [русский](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_core_RU.txt) или [английский](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_core_EN.txt) текст. Скопируй его целиком в первое сообщение нового чата. Следующим сообщением отправь задание. Для постоянных настроек есть [руководство по установке и отключению](installation.ru.md).

| Сколько знаков помещается | По-русски | По-английски |
| --- | --- | --- |
| Полная инструкция | [21 112 знаков](../assets/core.ru.txt) | [20 744 знака](../assets/core.en.txt) |
| До 5 000 знаков | [4 969](../assets/medium.ru.txt) | [4 988](../assets/medium.en.txt) |
| До 1 500 знаков | [1 476](../assets/compact.ru.txt) | [1 495](../assets/compact.en.txt) |

Выбери одну редакцию. Каждая короткая версия написана отдельно под свой лимит. Если поле позволяет, бери полную. В ней раскрыто, зачем создан Text Mode, как от первого звука имени переходят к описанию себя, к каким выводам пришёл Кирилл и что он предлагает. Отдельно разобрано, как отвечать на разные запросы.

<details>
<summary>Скачать конкретный файл 1.5.0</summary>

Выбери одну строку и один язык. Для разговора без установки достаточно полного текста выше.

| Формат | Русский | English |
| --- | --- | --- |
| До 5 000 знаков | [TXT · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_5000_RU.txt) | [TXT · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_5000_EN.txt) |
| До 1 500 знаков | [TXT · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_compact_RU.txt) | [TXT · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_compact_EN.txt) |
| Исходный текст навыка | [MD · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword-SKILL-ru.md) | [MD · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword-SKILL-en.md) |
| Архив навыка | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_skill_RU_1.5.0.zip) | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_skill_EN_1.5.0.zip) |
| Локальный каталог Codex | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_openai_local_marketplace_RU_1.5.0.zip) | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_openai_local_marketplace_EN_1.5.0.zip) |
| Плагин Claude | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_claude_plugin_RU_1.5.0.zip) | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_claude_plugin_EN_1.5.0.zip) |

[Состав выпуска](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/manifest.json) · [SHA-256](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/SHA256SUMS.txt)

Сборка 1.5.0 создаёт автономное руководство и архив исходников. [Собрать локально](installation.ru.md#build).

Архив прежней публикации сайта 1.4.2 · [Руководство](https://beforeword.xyz/model/toolkit/beforeword_AI.html) · [Исходники](https://beforeword.xyz/model/downloads/beforeword_toolkit.zip). За текущей инструкцией обратись к файлам 1.5.0 выше.

</details>

## Три проверки ответа

| Задание | На что посмотреть |
| --- | --- |
| `Зачем Text Mode?` | Показан ли переход от «Ты — Кирилл» к «Я — Кирилл»? Ясно ли, почему это касается и тех, кто никогда не пользовался ИИ? |
| `Переведи “I’m hugging you” на русский. Только перевод.` | Сохранилось ли «я» того, чью фразу перевели? Есть ли что-то сверх перевода? |
| `Рядом со штрихом я написал слово «штрих». Что появилось рядом?` | Обращено ли внимание на новые штрихи и на то, что само слово «штрих» пришлось выучить? |

Инструкция относится и к собственным формулировкам. Программа может дословно повторить вывод. У повторённых слов от этого не появляется никаких исключений.

## Файлы и проверки

- [Скачать выпуск](../downloads/1.5.0/) · [Контрольные суммы SHA-256](../downloads/1.5.0/SHA256SUMS.txt) · [Изменения](../CHANGELOG.md)
- [Примеры для API](../references/api-use.ru.md) · [Установка пакетов](installation.ru.md) · [Reader](../integrations/mcp/)
- [Как проверялись ответы](../references/evaluation.ru.md) · [Архив сравнений Text Mode](https://beforeword.xyz/ru/text-mode/method/)

[Сообщить о проблеме](https://github.com/beforeword/beforeword/issues/new?template=report_ru.yml). Укажи версию, редакцию, задание и нужный фрагмент ответа. Перед публикацией убери ключи доступа и личные сведения.

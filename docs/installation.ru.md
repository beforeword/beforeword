# Как использовать Text Mode 1.5.0

[English](installation.md) · [Руководство](ai-guide.ru.md) · [Открыть Text Mode](https://beforeword.xyz/ru/text-mode/)

## Где нужна инструкция?

| Задача | Как подключить |
| --- | --- |
| Один разговор | Первым сообщением отправь полный текст на [русском](../assets/core.ru.txt) или [английском](../assets/core.en.txt). Следом отправь задание. |
| Настройка ответов | Выбери один текст, который помещается целиком. У редакций [до 5 000 знаков](../assets/medium.ru.txt) и [до 1 500 знаков](../assets/compact.ru.txt) уже указана область действия. |
| Проект или плагин | Выбери один язык и один пакет из таблицы. |
| Запрос через API | [Подготовь запрос локально](../references/api-use.ru.md) и проверь JSON до отправки. Для подготовки ключ не требуется. |

Сохранённая настройка действует в тех разговорах, на которые она распространяется. Установленный навык доступен в пределах выбранного проекта или приложения. Для конкретной задачи обратись к нему явно.

## Как выбрать пакет

Скачай ZIP и прочитай README внутри. У обеих языковых редакций одно имя. Устанавливай одну из них. Язык ответа можно указать в самом запросе.

| Пакет | Русский | English |
| --- | --- | --- |
| Навык | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_skill_RU_1.5.0.zip) | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_skill_EN_1.5.0.zip) |
| Локальный каталог Codex | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_openai_local_marketplace_RU_1.5.0.zip) | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_openai_local_marketplace_EN_1.5.0.zip) |
| Плагин Claude | [ZIP · RU](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_claude_plugin_RU_1.5.0.zip) | [ZIP · EN](https://raw.githubusercontent.com/beforeword/beforeword/main/downloads/1.5.0/beforeword_claude_plugin_EN_1.5.0.zip) |

Для Codex распакуй проект целиком, включая скрытый каталог `.agents`. В архиве навыка сохрани файл `SKILL.md` в корне. Пакет Claude предназначен для сред, где доступна загрузка плагинов. В [каталоге](../catalog/README.ru.md) отдельно указаны локальные пакеты и статус заявок на публикацию.

## Как проверить, обновить или отключить

1. Сверь файл с его [контрольной суммой SHA-256](../downloads/1.5.0/SHA256SUMS.txt). Для macOS подойдёт `shasum -a 256 имя_файла`, для Linux — `sha256sum имя_файла`.
2. Отправь задание `Примени beforeword к строке «Я согласен». А если мне велели её переписать?` Сопоставь ответ с исходной строкой.
3. Для обновления замени старый текст или пакет. Начни новый разговор. Для отключения удали сохранённую инструкцию или отключи установленный пакет. Просьба остановиться в одном чате оставляет сохранённые настройки на месте.

<a id="build"></a>

## Как собрать автономное руководство

В корневом каталоге копии репозитория выполни эти команды с Python 3.12. Появятся локальное руководство в HTML, ZIP с исходными файлами и пакеты на обоих языках. Запросы к моделям не отправляются.

```sh
python3 -B scripts/build_downloads.py --output build/text-mode
python3 -B scripts/build_downloads.py --output build/text-mode --check
```

Открой `build/text-mode/beforeword_AI_1.5.0.html` в браузере. [Сверка исходников](../references/instruction-editions-1.5.0.json) · [Сообщить о проблеме](https://github.com/beforeword/beforeword/issues/new?template=report_ru.yml)

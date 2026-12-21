<!-- Kirill Shebetov · beforeword.xyz -->
# beforeword · MCP · stdio

## Русский

Локальный инструмент `beforeword` собирает задание для агента, сверяет цитаты и находит первое различие между двумя записями. Модель не вызывается. Сервер не читает вкладки, не подключается к браузеру, не открывает сетевой порт и не пишет журнал. Данные получает запускающий MCP-клиент. Если клиент отправляет текст в облако, действуют настройки клиента.

В клиенте с поддержкой MCPB откройте файл `.mcpb` и проверьте, что в нём один инструмент `beforeword` и автор Kirill Shebetov. Комплект без цифровой подписи. Его установка зависит от настроек клиента.

Для запуска вручную нужен Node.js 24. Из каталога `agent-mcp` запустите проверку и сервер командами ниже. Дополнительные пакеты не нужны. Рядом с каталогом `agent-mcp` оставьте `extension/agent-core.js` и `extension/analysis-core.js`. Сервер ждёт сообщения MCP на стандартном вводе. Для остановки закройте ввод.

## English

The local `beforeword` tool prepares an agent task, checks literal quotes and finds the first difference between two passages. It calls no model, reads no tabs, opens no network port and writes no log. The MCP client receives the text and may pass it to a remote model according to its own settings.

If your client supports MCPB, open the `.mcpb` file. Check for one tool, `beforeword`, and the author Kirill Shebetov. The bundle is unsigned. Installation depends on client settings.

For a manual start use Node.js 24. Keep `extension/agent-core.js` and `extension/analysis-core.js` alongside the `agent-mcp` directory. Run these commands from `agent-mcp`. No package installation is needed. The server waits for MCP input and exits at EOF.

```sh
node --test test-server.cjs
node server.cjs
```

### Быстрая проверка · Quick check

«Я прочитал.» В пересказе — «Он согласился.» Согласие добавил автор пересказа. При проверке по первому тексту цитата «согласился» не найдена. При проверке по второму она занимает позиции [3,13). И первое, и второе предложение состоят из выученных условных знаков. Ни одно слово не становится тем, что называет. «Называет» и «исключение» — тоже выученные слова.

“I read it.” The summary says “He agreed.” The person who wrote the summary added agreement. Check “agreed” against each passage. It occurs only in the summary, at [3,9). Both sentences use conventions we learned. No word becomes what it names. We learned “names” and “exception” too.

```json
{"task":"compare","text":"Я прочитал.","secondText":"Он согласился.","language":"ru","compact":true,"quotes":[{"source":"text","text":"согласился","occurrence":0},{"source":"secondText","text":"согласился","occurrence":0,"range":{"start":3,"end":13}}]}
```

```json
{"task":"compare","text":"I read it.","secondText":"He agreed.","language":"en","compact":true,"quotes":[{"source":"text","text":"agreed","occurrence":0},{"source":"secondText","text":"agreed","occurrence":0,"range":{"start":3,"end":9}}]}
```

Если оба текста уже есть у агента, добавьте `"compact":true` к аргументам вызова. Режим работает также с `packet`. Ответ `beforeword.check.v1` содержит задание, язык, инструкцию, формат ответа, длины исходников, первое различие и результаты проверки по номеру цитаты. Первый символ различия с каждой стороны может попасть в результат. При разборе используйте исходные тексты из вызова. В проверке `range` необязателен. `found` сообщает о буквальном совпадении для выбранного вхождения. `rangeMatches` отдельно указывает, совпадают ли обе заданные позиции. Совпадение не подтверждает вывод. Без `compact` сохраняется полный ответ 1.0.0.

When your agent already has the passages, add `"compact":true` to the tool arguments. This also works with `packet`. The `beforeword.check.v1` result includes the task, language, instruction, response format, source lengths, first difference and quote checks by index. Each side of the first difference can include one original code point. Read the original passages from your call. An optional `range` checks both positions. `found` reports a literal match at the chosen occurrence and `rangeMatches` independently reports whether the two offsets match. A literal match cannot validate the conclusion. Leave out `compact` to get the full 1.0.0 response.

### Настройка клиента · Client launch example

Укажите абсолютный путь к серверу. Название раздела настроек зависит от клиента.  
Replace the server path with the absolute path on your computer. The configuration key varies by client.

```json
{
  "mcpServers": {
    "beforeword": {
      "command": "node",
      "args": ["/absolute/path/to/agent-mcp/server.cjs"]
    }
  }
}
```

### Аргументы инструмента · Tool arguments

```json
{
  "task": "compare",
  "language": "ru",
  "text": "Я. Я.",
  "secondText": "Я. Ты.",
  "quotes": [
    { "source": "text", "text": "Я", "occurrence": 1 },
    { "source": "secondText", "text": "Ты", "occurrence": 0 }
  ]
}
```

```json
{ "task": "verify", "language": "en", "text": "The log records a click. The report says the user agreed." }
```

Для `read` и `verify` нужен один текст. Для `compare` обязательны оба. Вместо прямых полей передайте в `packet` строку JSON, скопированную из панели. Сервер проверит исходные поля и заново соберёт инструкцию и шаблон ответа. Цитаты `quotes` необязательны в обоих режимах. Результат содержит `packet`, `diff`, `quotes` и `offsets`. В первом примере цитаты занимают [3,4) и [3,5). Первое различие на позиции 3. Совпадение цитаты подтверждает только её буквальное присутствие. Происхождение и вывод требуют отдельной проверки.

Use `text` alone for `read` and `verify`. Only `compare` requires `secondText`. Alternatively supply a `packet` string containing JSON copied from the panel. The server validates source fields and rebuilds the instruction and response template locally. Either mode accepts optional `quotes`. Results contain `packet`, `diff`, `quotes` and `offsets`. In the comparison above the quote ranges are [3,4) and [3,5). The first difference starts at 3. A match establishes literal presence only. It cannot validate attribution or a conclusion.

### Границы · Limits

- `occurrence` — с нуля, включая пересечения. Zero-based, including overlaps. UTF-16 [start,end).
- `diff.firstDifference` — первая несовпадающая кодовая точка, `null` на конце строки. First differing code point, `null` on a side that has ended. Equal texts have `diff.equal: true` and `firstDifference: null`.
- `quotes[].found: false` — нет точного совпадения или выбранного вхождения. See `reason` and `matches` for a missing quote or an out-of-range occurrence.
- До 240 000 единиц UTF-16 на источник, до 32 цитат по 1 200 единиц. Up to 240,000 UTF-16 units per source, 32 quotes of up to 1,200 units each.
- MCP stdio · UTF-8 · JSON-RPC 2.0 · 4 MiB per input line · 32 nesting levels · 2025-11-25, 2025-06-18, 2025-03-26.
- При упаковке MCPB сохраните `manifest.json` в корне комплекта. For MCPB packaging keep `manifest.json` at the root and include `agent-mcp/server.cjs`, `extension/agent-core.js`, `extension/analysis-core.js` and `extension/icons/icon-128.png`.

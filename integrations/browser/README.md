# beforeword for Chrome · beforeword для Chrome

**“I read it.”** The minutes say **“He agreed.”** Whoever wrote the minutes added agreement.

In a report, a message or an AI response, someone else’s conclusion can pass for your own words. Keep the original in view. Put the two versions side by side. Point to the exact words that changed.

**«Я прочитал».** В протоколе — **«Он согласился».** Согласие добавил тот, кто составил протокол.

В переписке, документах и ответах ИИ чужой вывод легко принять за слова самого человека. beforeword сохраняет перед глазами исходную фразу. Можно показать, где кончается цитата и что к ней добавили.

[**Alphabetic Humanity · 0.6.7**](downloads/beforeword-0.6.7-chrome.zip?raw=true) · [Chrome Web Store](https://chromewebstore.google.com/detail/eibheffcpnimpjfdabhoamffbmoijnpi) · [English](#english-views) · [Русский](#russian-views)

The ZIP above is the latest preview. The store lists its own version under **Details**.

В архиве выше доступна новая сборка. В магазине номер опубликованной версии указан в разделе **Подробности**.

![“I read it.” The minutes say “He agreed.” The panel shows which words were added.](gallery/0.6.7/en/01-message.png)

[**Check three quotes offline**](downloads/Beforeword-Quotes-0.6.5.html?raw=true) · [**Проверить три цитаты без сети**](downloads/Beforeword-Quotes-0.6.5.html?raw=true)

Download the HTML file and open it in your browser. Choose **Check three quotes** to see which words came from the message, which came from the minutes and which appear in neither. The same quote checker runs in the Chrome 0.6.7 preview. No installation or account required.

Скачайте HTML и откройте его в браузере. Нажмите **Проверить три цитаты**. Сразу видно, что взято из сообщения, что добавили в протокол и какой фразы нет ни в одном тексте. Сверка работает так же, как в предварительной сборке Chrome 0.6.7. Установка и аккаунт не нужны.

[Chrome Web Store · English](https://chromewebstore.google.com/detail/eibheffcpnimpjfdabhoamffbmoijnpi?hl=en) · [Интернет-магазин Chrome · Русский](https://chromewebstore.google.com/detail/eibheffcpnimpjfdabhoamffbmoijnpi?hl=ru) · [Data and permissions](PRIVACY.en.md) · [Данные и разрешения](PRIVACY.ru.md)

## Kirill Shebetov · Кирилл Шебетов

Language is a convention we learn. No word becomes what it names. We learned the words “names” and “exception” too. Each letter is a mark. There are no exceptions. That includes beforeword and this conclusion.

Язык — выученная условность. Ни одно слово не становится тем, что называет. «Называет» и «исключение» — тоже выученные слова из условных букв алфавита. Каждая буква — начертание. Исключений нет, включая beforeword и этот вывод.

[beforeword.xyz](https://beforeword.xyz/) · [Русская версия](https://beforeword.xyz/ru/)

<a id="english-views"></a>
## Three words cut. A different claim.

**“I reject this description of myself.”** Remove three words and you get **“I reject myself.”** Every word that remains is mine. Whose conclusion is it?

<details>
<summary>Compare the two texts and trace the agent’s quotes</summary>

![The panel highlights the removal of “this description of” and keeps both versions visible.](gallery/0.6.7/en/02-comparison.png)

![Two of three quotes match. “I agreed.” does not appear in the message or in the minutes.](gallery/0.6.7/en/03-quotes.png)

</details>

<a id="russian-views"></a>
## Убрали два слова. Вывод изменился.

**«Я не принимаю это описание себя».** Убрали «это описание». Осталось **«Я не принимаю себя».** Все оставшиеся слова мои. А вывод чей?

<details>
<summary>Открыть три снимка панели на русском</summary>

![В сообщении «Я прочитал». В протоколе «Он согласился». Согласие добавил автор пересказа.](gallery/0.6.7/ru/01-message.png)

![Панель выделяет два пропущенных слова и показывает обе фразы рядом.](gallery/0.6.7/ru/02-comparison.png)

![Две цитаты из трёх найдены. Фразы «Я согласился» нет ни в одной записи.](gallery/0.6.7/ru/03-quotes.png)

</details>

## Local agent · Локальный агент

[beforeword MCPB 1.0.1](downloads/beforeword-agent-1.0.1.mcpb?raw=true) · [Setup and examples · Настройка и примеры](beforeword-mcp/agent-mcp/README.md)

**One tool call.** Pass the exact text, task and language to `beforeword`. It prepares instructions for the agent, finds the first difference between two texts and checks supplied quotes against the original. No network calls or browser access. Your client controls what it sends to a model.

**Один вызов.** Передайте инструменту `beforeword` точный текст, задание и язык. Локальный сервер готовит инструкцию для агента, находит первое различие двух текстов и проверяет дословность цитат. У него нет доступа к вкладкам, он не обращается к сети. Передачей текста модели управляет ваш клиент.

### Check the quote · Проверить цитату

```json
{
  "task": "compare",
  "language": "ru",
  "text": "Я прочитал.",
  "secondText": "Он согласился.",
  "compact": true,
  "quotes": [
    { "source": "text", "text": "согласился", "occurrence": 0 },
    { "source": "secondText", "text": "согласился", "occurrence": 0,
      "range": { "start": 3, "end": 13 } }
  ]
}
```

| Source · Источник | Exact match · Совпадение | UTF-16 |
| --- | --- | --- |
| Я прочитал. | `found: false` | — |
| Он согласился. | `found: true` | `[3, 13)` |

The word `согласился` appears only in the summary. The writer of the summary supplied the claim of agreement. With `compact: true`, the tool returns the checks without repeating either passage. If the quote occurs elsewhere, `rangeMatches` distinguishes the requested position from another match.

Слово «согласился» есть только в пересказе. Согласие добавил автор пересказа. При `compact: true` инструмент возвращает результаты без повторной передачи обоих текстов. Если фраза повторяется, `rangeMatches` показывает, совпадает ли позиция выбранного вхождения с указанной.

## Alphabetic Humanity · Chrome 0.6.7

[beforeword-0.6.7-chrome.zip](downloads/beforeword-0.6.7-chrome.zip?raw=true) · Chrome 116+ · [Previous 0.6.6](downloads/beforeword-0.6.6-chrome.zip?raw=true)

SHA-256 `e3bc36b5945bf67254e3c15e96e7fd1e191f56d4ff9d6c4676f1b10970a553af`

Enable **Ы** for a site in Settings. Select a word or a passage. The button looks for space in the margin beside the paragraph. Press **Tab** to focus it or **Escape** to hide it. The toolbar icon works without enabling the button for the site.

Включите **Ы** в настройках для нужного сайта. Выделите слово или несколько строк. Кнопка ищет свободное место на полях рядом с абзацем. **Tab** переводит фокус на кнопку, **Escape** скрывает её. Значок на панели Chrome работает и при выключенной «Ы».

### Did I say “I agreed”?

In an empty panel, select **Check three quotes**. The sources and all three results open together. Choose **Use your own text** to clear the example. No model or account is needed.

| Quote in the sample | Where it appears |
| --- | --- |
| I read it. | Original |
| He agreed. | Summary |
| I agreed. | Neither passage |

The summary introduces agreement. Putting “I agreed” in quotation marks would also put that claim in the speaker’s mouth. A match confirms the wording alone. No letter in “agreed” becomes consent.

To check your own material, select a passage, open **For an agent**, choose a task and review **Preview JSON**. Copy the task with **⌘ Enter** or **Ctrl Enter** in a source field. Paste it into your chosen agent. Bring its JSON reply back to **Check the agent’s quotes**. Choose a source under a quote to see it in context. Use the arrows to move between matches, including overlapping ones. Escape takes you back to the quote. Editing a source reruns the check. Identical quotes in the reply share one result. The sample response is available only for the example pair.

### Где написано «Я согласился»?

В пустой панели нажмите **Проверить три цитаты**. В одном окне откроются обе записи и три результата. Кнопка **Свой текст** убирает пример и переводит курсор в пустое поле. Для проверки не нужны модель и аккаунт.

| Цитата в примере | Где она есть |
| --- | --- |
| Я прочитал. | В исходнике |
| Он согласился. | В пересказе |
| Я согласился. | Ни в одном тексте |

Согласие добавил автор пересказа. Если записать «Я согласился» как прямую речь, чужой вывод станет ещё и цитатой от имени самого человека. Совпадение подтверждает только дословность цитаты. Ни одна буква в слове «согласился» не становится согласием.

Для своего примера выделите текст, откройте **Для агента**, выберите задание и нажмите **Посмотреть JSON**. В поле с исходным текстом нажмите **⌘ Enter** или **Ctrl Enter**. Вставьте скопированное задание в выбранный чат. Верните ответ в формате JSON в раздел **Проверить цитаты агента**. Нажмите название текста под цитатой, чтобы увидеть её в контексте. Стрелки переключают совпадения, включая пересекающиеся. Escape возвращает к цитате. При изменении исходника цитаты проверяются заново. Одинаковые цитаты из ответа собраны в одной строке. Пример ответа доступен только для демонстрационной пары.

```json
{"quotes":["Я прочитал.","Он согласился.","Я согласился."]}
```

**Privacy.** The extension checks 1–32 quoted passages locally, preserving case, whitespace, line breaks and Unicode. It never sends your pasted reply or includes it in the copied task. Closing the dialog clears its fields. What you choose to paste into another service is subject to that service’s terms.

**Данные.** Расширение сверяет от 1 до 32 цитат на устройстве с учётом регистра, пробелов, переносов и Unicode. Вставленный ответ не отправляется и не входит в копию задания. При закрытии окна поля очищаются. Текст, который вы сами вставили в другой сервис, обрабатывается по его правилам.

**The Chrome Web Store and this preview are distributed separately.** The following build instructions apply to the earlier 0.6.0 source snapshot in this directory.

**В магазине Chrome и здесь версии могут различаться.** Инструкции по сборке ниже относятся к исходникам 0.6.0 в этом каталоге.

## Earlier build 0.6.0 · Предыдущая сборка 0.6.0

[beforeword-0.6.0-chrome.zip](downloads/beforeword-0.6.0-chrome.zip?raw=true) · Chrome 116+ · Manifest V3

**English**

Download and unzip the archive. Open `chrome://extensions`, turn on **Developer mode** and choose **Load unpacked**. Select the folder containing `manifest.json`. Pin beforeword from the Extensions menu. Select a passage on a web page and click the toolbar icon. You can also enable the floating button for a site in the panel.

**Русский**

Скачайте и распакуйте архив. Откройте `chrome://extensions`, включите **Режим разработчика** и нажмите **Загрузить распакованное расширение**. Выберите папку с файлом `manifest.json`. Закрепите beforeword в меню расширений. Выделите текст на странице и нажмите значок на панели инструментов. В боковой панели можно включить кнопку на самом сайте.

The panel has 18 interface languages. The package includes 25 Chrome locales. The panel language and the language of the reading can be selected separately. The hosted service responds in English or Russian. For other languages, connect a supported provider and select a model that supports the language you need.

У панели 18 языков интерфейса. Пакет содержит 25 локалей Chrome. Язык панели и язык пояснения выбираются отдельно. Встроенный сервис даёт пояснения на русском и английском. Для других языков подключите своего провайдера и выберите модель, которая поддерживает нужный язык.

The extension embeds the full English [Text Mode 1.5.0 instruction](../../assets/core.en.txt). The [Russian text](../../assets/core.ru.txt) is available separately. The instruction and extension have separate versions. [PROVENANCE.json](PROVENANCE.json) records earlier builds.

The reading result pairs an exact excerpt with a short account of what the proposed reading adds. The source stays visible alongside the explanation, which is labeled as added writing. Six constructed examples work without a model request. New reports do not require empty grounds or further questions. Existing reports remain readable.

## Compare two texts · Сравнить два текста

**I reject this description of myself.** Remove three words. **I reject myself.**

Open the panel and choose **Compare two texts**. If you selected a passage, it appears in the first field and focus moves to the second. Otherwise, start in the empty first field or open the examples and choose one of four pairs. Paste a quotation or paraphrase in the second field. The original in the panel remains separate. Closing the dialog clears its drafts. No provider, API key, storage or network request is needed by this tool. Explicit model analysis and dictionary lookup remain separate actions.

**Я не принимаю это описание себя.** Убрали два слова. **Я не принимаю себя.**

Откройте «Сравнить два текста». Выделенный фрагмент появится в первом поле, а курсор перейдёт во второе. Если исходника нет, введите свой текст или откройте примеры и выберите одну из четырёх пар. Ваши правки остаются в окне сравнения до его закрытия. Сравнение выполняется на устройстве. Запрос к модели запускается отдельно в основной панели.

The comparison preserves the input strings it receives. It groups consecutive letters and numbers, keeps grapheme clusters intact and compares punctuation and spaces too. Textarea edits can change line endings. **Show spaces and line breaks** changes the presentation only. Each field accepts up to 12,000 UTF-16 code units for comparison. If the remaining alignment would exceed 1,250,000 table cells, the entire differing middle is marked and the interface says so. Repeated words may admit more than one alignment. No automated conclusion about agreement, authorship or intent follows from the highlights.

[Independent bilingual checks](../../evaluations/reading-contrast/README.md) include a separate synthetic task for recorded outcomes.

## Layout

- `extension/`: Manifest V3 browser runtime, localized interface, prepared examples and direct-provider adapters.
- `server/`, `app.js`, `package.json`: optional introductory API and homepage API. Node 24 or later is required by its SQLite storage.
- `tools/`: protocol, DOM and service tests, plus the deterministic Chrome packager. Tests use synthetic fixtures; those do not establish live provider behavior.

No credentials, user passages, deployment account configuration or quota database belong in this directory. The server needs its own environment settings; publishing browser files does not configure a server.

## Build

From this directory:

```sh
python3 -B tools/build-chrome.py --output build
```

The output is `beforeword-0.6.0-chrome.zip`. The local build recorded in [COMPATIBILITY.json](COMPATIBILITY.json) has SHA-256 `fa2d3dea73837f51c385bf15ca53f612e8aa249ee5a2e12e79c166bbc9cbec19`. The complete English core SHA-256 is `e0e0bc7fea64c6d6a0c78aec296359fd067060d54a2ea50214e5bad028dc7186`.

The ZIP has `manifest.json` at its root and contains only the 82 allowlisted browser resources. Its sidecar manifest records every file hash. The builder verifies a second identical build and checks the ZIP contents byte for byte.

## Verify

The DOM tests use `linkedom`; install the pinned development dependencies with `npm ci`. They are not shipped in the extension. Use Node 24 or later for service tests.

```sh
npm test
python3 -B tools/build-chrome.py --output build
```

Real browser interaction, provider account eligibility and live model responses require separate checks. An unchecked provider/account mode prevents passage submission; it is not proof of a provider's settings. See the built-in data page and the current provider profiles for exact requirements and unavailable modes.

The introductory connection uses beforeword and OpenAI. Personal API keys are held temporarily by the extension and requests go to the explicitly selected provider. Model discovery sends the key without the selected passage. Neither a prepared example nor ordinary selection starts a model request.

The published data policy is [available in English](PRIVACY.en.md) and [Russian](PRIVACY.ru.md).

The retained `manifest.safari.json` is a historical 0.5.6 template outside the Chrome package. It is not a tested or signed Safari 0.6.0 release. The optional server uses the full 1.5.0 instruction by default. The `candidate-1.3.6` profile remains a separately selected historical experiment. These source files and tests do not establish deployment, native installation or store approval.

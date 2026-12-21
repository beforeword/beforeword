# beforeword browser integration

## Install in Chrome · Установка в Chrome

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

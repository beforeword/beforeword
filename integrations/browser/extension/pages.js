'use strict';
(() => {
  const copy = {
  "en": {
    "title": "beforeword — writing and reading",
    "privacyTitle": "beforeword — extension privacy",
    "eyebrow": "Written form",
    "headline": "A written word does not become what it names.",
    "intro": "Even when we have learned to read it.",
    "openPanel": "Open beforeword",
    "seeExample": "Examine an example",
    "releaseStatus": "Chrome 0.6.0. Exact excerpts and a proposed reading. Prepared examples work without AI requests; dictionary lookup is available separately.",
    "platform": "This package is for Chrome on a computer, version 116 or newer. See the website for the current status of other browser packages.",
    "stepsTitle": "Open the text. Choose when to analyze.",
    "step1Title": "Enable it on this site",
    "step1": "Open beforeword from the toolbar and choose “Enable the button on this site”. Allow access to this site when the browser asks.",
    "step2Title": "Open the writing",
    "step2": "Select ordinary text and choose the beforeword symbol, toolbar icon or context-menu item. The panel opens with that passage; no model request starts.",
    "step3Title": "Choose to examine it",
    "step3": "Check the passage and destination shown in the panel. Choose “Examine writing” or press Ctrl/Cmd+Enter in the text field when you want to send it. Exact excerpts stay beside the proposed reading.",
    "sampleLabel": "Prepared example · no AI request",
    "sampleQuote": "Original writing",
    "sampleRecord": "My name is on the participant list. Does that mean this written entry is me?",
    "sampleReadingTitle": "Proposed reading",
    "sampleNote": "One of six prepared examples. Opening it sends no text to a model.",
    "frameLabel": "The explanation is writing too",
    "frame": "“Letters”, “conventions” and “reading” are words introduced by this explanation. The same examination applies to them.",
    "frameBoundary": "Writing does not become what it names.",
    "selfApplies": "Definitions, explanations and beforeword’s own words remain within this boundary.",
    "limitsTitle": "The scope of the analysis",
    "limits": "The analysis shows a proposed way of reading the chosen writing. It does not reconstruct a person’s actual reading or learning history. beforeword’s explanation remains writing too.",
    "limitsInput": "Long pasted text is kept intact. One section of up to 12,000 UTF-16 units is chosen for each request, with its bounds shown before sending. Other sections are not sent automatically.",
    "limitsFailure": "An absent entry, an unsupported entry layout and a failed connection are different results. Missing data does not mean that a word has no use or meaning. A failed lookup or analysis is never replaced by an invented definition or an authored example.",
    "setupTitle": "Start using beforeword",
    "setup": "beforeword is already installed in Chrome. Open it from the browser toolbar or the context menu of selected text. You can pin its icon through Chrome’s Extensions menu. To enable the button on a page, grant access to that site in the beforeword panel. You can also paste text directly. The website lists current packages and any separate test-installation instructions.",
    "restricted": "Paste up to 240,000 UTF-16 units and choose a section to examine. Page capture is limited to a selected passage of up to 12,000 units; inputs, passwords and editable areas are excluded.",
    "demo": "Prepared examples work without a model. Dictionary lookup needs internet access. A page on an iPhone is not an installed Safari extension and cannot access other tabs.",
    "privacyLink": "Extension data and permissions",
    "privacyIntro": "beforeword helps you examine selected or pasted writing. Hovering and selecting alone send nothing to a model. The toolbar, context menu and beforeword symbol capture or display text without a model request. To send the displayed passage, choose “Examine writing” in the panel or press Ctrl/Cmd+Enter in its text field. A separate dictionary action sends the chosen word to Wiktionary.",
    "privacyStatus": "Chrome extension 0.6.0 · Updated 20 December 2026. This policy covers the extension, including its optional AI and dictionary features. The main website has a separate data policy.",
    "savedTitle": "In your browser",
    "savedSelection": "Each browser window keeps its latest selection separately in temporary extension storage. The panel can reopen it in the same window. Replacing or resetting the selection, closing that browser window or ending the session clears that copy. The site origin excludes the path and query. Tab and passage-position information may also be stored. If session storage is unavailable, the copy is held in memory and can disappear when the extension context closes.",
    "savedSession": "A temporary beforeword token is created for an explicit introductory analysis and expires on the server after 24 hours. A separate random installation identifier persists locally between sessions to count the 8 introductory analyses. It is not an account name.",
    "savedLanguage": "Language preferences for the interface, help pages and analysis, enabled site origins, model connection settings without the key and the cached allowance persist locally. A confirmed own-model checklist also saves its policy version, connection profile, accepted items, confirmation time and a SHA-256 digest binding the settings to the key; it does not save the key itself in permanent preferences. Current text, reports and dictionary results stay in panel memory. Hiding or closing the panel does not guarantee that its memory is destroyed. beforeword does not synchronize these settings through Chrome Sync.",
    "sentTitle": "When text is sent",
    "sent": "beforeword helps you examine selected or pasted writing. Hovering and selecting alone send nothing to a model. The toolbar, context menu and beforeword symbol capture or display text without a model request. To send the displayed passage, choose “Examine writing” in the panel or press Ctrl/Cmd+Enter in its text field. A separate dictionary action sends the chosen word to Wiktionary.",
    "sentContent": "The introductory AI connection sends data to api.beforeword.xyz. Session creation sends the installation identifier and quota-version information, without the selected text. Analysis sends the selected passage, language and format information with a temporary session token. The server adds the beforeword instruction and sends the model request to OpenAI.",
    "sentOrigin": "The source page’s address is not added to the model request. A URL or personal information written inside the passage remains part of the passage. Installation identifiers and session tokens are not forwarded to OpenAI as separate fields. Network requests also expose ordinary connection metadata, including an IP address, to their recipients.",
    "serverTitle": "beforeword’s AI server",
    "serverPrivacy": "The beforeword AI application does not save or log the passage or report. Its quota database stores hashes of installation identifiers and session tokens, a network identifier derived from the connection address with a server secret, the extension origin, expiry times, counters and temporary reservations. These records operate the allowance, prevent concurrent overuse and protect the service. A hash is not a guarantee of anonymity.",
    "serverLimits": "An installation’s completed-analysis count has no daily reset or automatic expiry. Sessions expire after 24 hours; temporary reservations expire after 2 minutes. Expired temporary records are removed during later database operations. Resetting the panel does not remove these server records or backups.",
    "noTracking": "The extension adds no analytics, browser fingerprinting, advertising, external fonts or remotely loaded executable code. This statement describes beforeword’s extension, not every service or external website you choose to use.",
    "permissionsTitle": "Permissions",
    "permissionTab": "Temporary access to the current tab after you invoke the extension.",
    "permissionScript": "Capture ordinary selected text or a chosen page block and display the optional in-page button.",
    "permissionPanel": "Show the reading interface in Chrome’s side panel.",
    "permissionMenu": "Offer beforeword in the selected text’s menu.",
    "permissionStorage": "Keep local preferences, the installation ID and allowance, the own-model review record, and temporary passage, token and personal key.",
    "permissionService": "Create a session and send an introductory analysis only on explicit activation.",
    "permissionScope": "Site access and personal-model host access are optional and requested for the chosen origins. The broad optional host patterns in the package allow you to choose a site or endpoint; they do not grant every site automatically. Chrome requests identity permission when you connect OpenRouter. Turning off the in-page button does not revoke a browser permission already granted; manage it in Chrome’s extension settings.",
    "clearTitle": "Reset",
    "clear": "Reset clears the current passage and report, the selection in this window and the local beforeword token. It preserves the installation identifier, allowance and own-model settings and key. Use the separate forget-key action to remove the locally held personal key and its saved review confirmation. A key created through OpenRouter sign-in can also be revoked in the provider account. Browser extension settings control granted site access. Copied files and data already sent to recipients are separate.",
    "demoTitle": "Package preview",
    "demoPrivacy": "Manual input and labelled authored AI examples stay in page memory. Opening them does not call a model. Dictionary lookup makes the same explicit requests to Wiktionary described above; it is not an offline dictionary.",
    "linksTitle": "External links",
    "links": "External source, license and beforeword.xyz links open only when chosen. Wikimedia, your browser, model providers and hosting infrastructure have their own data practices.",
    "about": "About beforeword",
    "accessNote": "API requests use tokens from beforeword’s budget. Each installation gets 8 analyses where service access is enabled. This allowance does not renew daily. Prepared examples and optional dictionary lookup do not use it.",
    "trialTitle": "AI connections and introductory analyses",
    "trial": "The 8 analyses belong to this installation. Reset does not renew them. Failed or invalid results do not use a report; cancellation must reach the server before completion. A connection loss after completion does not reverse the count.",
    "ownModel": "In Settings → Model connection → Your own model, choose OpenAI, Claude, Gemini, Grok, OpenRouter, DeepSeek, Mistral or Groq. Add a key, then load the models available to your account or enter a model ID. Compatible endpoints can also be entered manually. Listing a model does not guarantee a valid analysis.",
    "ownModelData": "Own-model requests go directly to the selected service. The key uses session storage, or memory only where that storage is unavailable. It may be lost when the browser session or extension context closes. It is not saved in permanent preferences or sent to beforeword’s server.",
    "savedKey": "A personal API key, including one obtained through OpenRouter sign-in, uses temporary extension storage or memory. It is not saved in permanent preferences, exposed to page scripts or sent to beforeword’s server. A browser session can contain several openings of the panel.",
    "ownDataTitle": "Your own model",
    "ownData": "In the optional own-model connection, the passage, language, beforeword instruction, model choice and your API key go directly to the service you select. An Anthropic workspace identifier is included if configured. These requests do not pass through beforeword’s server. Loading the available model list sends the key but no selected passage.",
    "permissionSite": "Show the in-page button and outline on a site you choose.",
    "permissionModel": "Send directly to the personal-model endpoint you choose.",
    "siteOrigin": "Site origin",
    "modelOrigin": "Model origin",
    "accountTitle": "Connect an account",
    "account": "OpenRouter sign-in is optional. After your action and approval on its authorization page, the extension exchanges a temporary authorization code and verification data for an API key. It does not read chat cookies or use your Google profile. The key follows the temporary storage rules above. Other model connections use an API key you provide.",
    "permissionIdentity": "Complete an OpenRouter connection after you choose to sign in; used by the Chrome build.",
    "accountLimit": "Signing in to a chat website does not connect that session to beforeword. A chat subscription does not replace the API connection offered here.",
    "betaLink": "Try the public beta without installing anything",
    "dictionaryTitle": "Optional: dictionary lookup",
    "dictionaryStep1": "Choose a word in the original, or enter a word or phrase. The original stays unchanged.",
    "dictionaryStep2": "Read the definitions in the selected Russian or English Wiktionary edition. Their source and revision are linked. Alternative senses remain separate.",
    "dictionaryStep3": "Choose a word inside a definition to continue. The path records your choices and marks returns to earlier entries; it does not automatically expand an entire language.",
    "dictionaryBoundary": "These are the words used to explain the entry in this dictionary. The definition is writing too.",
    "dictionaryLookup": "No automatic stemming or choice of the “right” sense. A changed lookup form is shown separately from the source. Missing entries and unsupported layouts remain visible limits.",
    "dictionaryPrivacyTitle": "Online dictionary requests",
    "dictionaryPrivacy": "The selected query goes directly to en.wiktionary.org/w/api.php or ru.wiktionary.org/w/api.php. The whole passage, page address, beforeword ID and model key are not included. Requests omit credentials and referrer; Wikimedia still receives the query and ordinary network information, including the connection address.",
    "dictionaryMemory": "Definitions, lookup results and the current path use page memory, with no permanent dictionary history added by beforeword. Destroying or reloading the panel clears that memory; hiding the panel may keep it alive. The browser and Wikimedia can handle network data under their own policies.",
    "dictionaryLicense": "Definition text is extracted from a linked Wiktionary revision and credited to its contributors under CC BY-SA 4.0. Examples, references and formatting are removed; HTML spacing is simplified without paraphrasing. The source entry remains available for its full layout and notices.",
    "dictionarySources": "Wiktionary sources and data policy",
    "privacyPurposeTitle": "Purpose and your choice",
    "privacyPurpose": "Text is processed to show the writing, offer a reading beside exact excerpts, or look up a chosen word. The destination and the passage to send are shown in the panel before analysis. You choose whether to start analysis with the button or keyboard shortcut, which connection to use and whether to enable the in-page button for a site. Prepared examples do not call a model.",
    "privacyOpenAITitle": "OpenAI in the introductory connection",
    "privacyOpenAI": "OpenAI says API data is not used for training unless the customer opts in. Its abuse-monitoring logs may contain prompts and responses, kept by default for up to 30 days, with legal and safety exceptions. beforeword sends store:false; this does not promise zero retention.",
    "privacyOpenAILink": "OpenAI · API data controls",
    "privacyOwnTerms": "The connection list includes OpenAI, Anthropic, Google Gemini, xAI, OpenRouter, DeepSeek, Mistral, Groq and a compatible endpoint you enter. Availability of text analysis depends on the processing mode described below. OpenRouter can forward a request to another model provider. The selected service, route, account and plan determine retention, permitted security review and charges.",
    "privacyHostingTitle": "Hosting and service records",
    "privacyHosting": "beforeword’s API runs on Namecheap VPS hosting. Technical web-server logs may contain the connection IP address, date and time, request path, response status and browser information. Non-empty logs are configured for daily rotation with up to 14 archives. These settings do not guarantee deletion from all backups or the hosting provider’s own records; those are separate from the application’s quota database.",
    "privacyHostingLink": "Namecheap · Privacy policy",
    "privacyTransport": "External model and dictionary requests use HTTPS. A manually configured model on localhost or 127.0.0.1 may use HTTP on your own computer. The extension does not automatically read all tabs or your browsing history, and excludes editable fields from page capture.",
    "privacyUseTitle": "Limited Use commitment",
    "privacyUse": "beforeword’s use of extension user data adheres to the Chrome Web Store User Data Policy, including its Limited Use requirements. beforeword uses and transfers data only for the disclosed reading features and their necessary operation and security. beforeword does not sell user data or use it for personalized advertising, data brokerage or credit decisions.",
    "privacyHuman": "beforeword permits human access only with your explicit consent to specific data, where necessary for security or law, or for lawful internal operations using aggregated and anonymized data. This commitment governs beforeword’s handling; the linked recipients describe their own processing.",
    "privacyUseLink": "Chrome Web Store · Limited Use",
    "privacyRecipientsTitle": "Recipient policies",
    "privacyRecipients": "Only the recipient needed for the action you choose receives that request. For a custom compatible endpoint, consult the operator of the address you enter. Provider terms can change; the links below describe the services separately.",
    "privacyContactTitle": "Contact and deletion requests",
    "privacyContact": "For questions about this policy or a request concerning data held by beforeword, contact mail@beforeword.xyz. Describe the feature and approximate time involved; do not email API keys or session tokens. For data held by your chosen model provider or Wikimedia, use that recipient’s privacy contact. Changes to this policy will be dated on this page.",
    "privacyWebLink": "This policy on beforeword.xyz",
    "privacyModesTitle": "Own-model processing modes",
    "privacyReview": "Before sending a passage to your own model, the extension requires you to review the connection-specific conditions and explicitly confirm the applicable account settings. It does not read or independently verify your provider account settings. A change of provider, protocol, address, model, workspace or key requires a new confirmation. Obtaining a model list sends the key to the chosen service and can happen before this review; it sends no passage. The extension does not automatically switch to another provider or relax these request conditions after a failure.",
    "privacyStandardAPIs": "For OpenAI, Anthropic, xAI and Groq, the review requires that the account has not enabled or authorized general model training on this material. These API services describe no general training by default or without customer permission. That does not mean no retention or human access: their policies allow operational, abuse-prevention and legal processing. Standard periods and exceptions differ by provider, model and agreement; approved zero-retention arrangements are separate. beforeword does not promise that such an arrangement is active.",
    "privacyOpenRouter": "For OpenRouter, every analysis request requires upstream endpoints classified by OpenRouter as denying data collection and supporting zero data retention. The account review separately requires prompt/response logging, data-sharing discounts or model-improvement sharing, and Broadcast/export of this material to be disabled. Request routing cannot turn those account options off. OpenRouter can still keep request metadata and permits some temporary memory caching under its zero-retention classification; this is not a promise that every record throughout the chain is immediately erased.",
    "privacyGemini": "Gemini analysis requires your confirmation that the key belongs to a Cloud project with active billing, that this material is not contributed through shared datasets or improvement feedback, and that you meet its age, region and professional-use requirements. Unpaid processing is not offered for this feature. Paid processing still includes abuse-monitoring retention, ordinarily 55 days, and possible review of flagged content under Google’s terms.",
    "privacyMistral": "Mistral analysis requires Anonymous improvement data to be disabled in Admin → Privacy. This release allows only the reviewed generally available model IDs mistral-small-2603, mistral-medium-3-5 and mistral-large-2512. Moving aliases and Experimental, Labs or Preview models are not enabled: their terms can permit training despite other settings. Ordinary API content can be retained for up to 30 rolling days for abuse monitoring; approved account-level zero retention is separate.",
    "privacyDeepSeek": "DeepSeek remains in the connection list and can load its model list. Direct text analysis is disabled in this release because a documented account-wide API mode excluding general training on all supplied material has not been established. A personal-data opt-out does not by itself establish that mode. No passage is sent to the direct DeepSeek API for analysis.",
    "privacyCompatible": "For a remote compatible endpoint, you must have checked that its operator and downstream processors use the material only for the requested feature and related security, and exclude general training or unrelated reuse. Recognized official provider hosts retain their provider-specific checks. For localhost or 127.0.0.1, you must have checked that the server processes locally without external forwarding or general training. A loopback address alone does not prove this. These are your declarations about the actual service, not a technical verification or privacy certification by beforeword.",
    "sampleReadingBefore": "After “My name”, the question asks whether “this written entry is me”. A name can be learned and recognized as referring to you. ",
    "sampleReadingStrong": "That step proposes treating the written name as the person it names.",
    "sampleReadingAfter": " Even when read as yours, the name remains writing."
  },
  "ru": {
    "title": "beforeword — написанное и чтение",
    "privacyTitle": "beforeword — данные расширения",
    "eyebrow": "Письменная форма",
    "headline": "Написанное слово не становится тем, что им называют.",
    "intro": "Даже когда мы умеем его читать.",
    "openPanel": "Открыть beforeword",
    "seeExample": "Рассмотреть пример",
    "releaseStatus": "Chrome 0.6.0. Точные цитаты и предлагаемое прочтение. Готовые примеры работают без запроса к ИИ; словарь доступен отдельно.",
    "platform": "Этот пакет предназначен для Chrome на компьютере версии 116 или новее. Текущее состояние пакетов для других браузеров указано на сайте.",
    "stepsTitle": "Откройте текст. Выберите, когда разобрать.",
    "step1Title": "Включите для сайта",
    "step1": "Откройте beforeword на панели браузера и нажмите «Включить кнопку на этом сайте». Подтвердите доступ к сайту в запросе браузера.",
    "step2Title": "Откройте запись",
    "step2": "Выделите обычный текст и нажмите значок beforeword, кнопку на панели браузера или пункт контекстного меню. Фрагмент откроется в панели; запрос модели не начнётся.",
    "step3Title": "Выберите разбор",
    "step3": "Проверьте фрагмент и получателя в панели. Когда захотите отправить текст, нажмите «Рассмотреть запись» или Ctrl/Cmd+Enter в поле текста. Точные цитаты останутся рядом с предлагаемым прочтением.",
    "sampleLabel": "Готовый пример · без запроса к ИИ",
    "sampleQuote": "Исходная запись",
    "sampleRecord": "В списке участников стоит моё имя. Значит, эта запись — я?",
    "sampleReadingTitle": "Предлагаемое прочтение",
    "sampleNote": "Один из шести подготовленных примеров. Его открытие не отправляет текст модели.",
    "frameLabel": "Пояснение тоже написано",
    "frame": "Слова «буквы», «правила» и «прочтение» добавлены этим пояснением. К ним применяется тот же разбор.",
    "frameBoundary": "Написанное не становится тем, что им называют.",
    "selfApplies": "Это относится также к определениям, объяснениям и словам beforeword.",
    "limitsTitle": "Что охватывает разбор",
    "limits": "Разбор показывает предложенный способ чтения выбранной записи. Он не восстанавливает фактическое чтение человека или историю его обучения. Пояснение beforeword также остаётся записью.",
    "limitsInput": "Большой вставленный текст сохраняется целиком. Для запроса выбирается часть до 12 000 единиц UTF-16; границы показаны перед отправкой. Другие части не отправляются автоматически.",
    "limitsFailure": "Отсутствие статьи, неподдерживаемая разметка и ошибка соединения показываются отдельно. Отсутствие данных не означает, что слово не используется или не имеет значения. Ошибка не подменяется придуманным определением или составленным примером.",
    "setupTitle": "Начать пользоваться beforeword",
    "setup": "beforeword уже установлен в Chrome. Откройте его с панели браузера или из контекстного меню выделенного текста. Значок можно закрепить через меню «Расширения» Chrome. Чтобы включить кнопку на странице, разрешите доступ к этому сайту в панели beforeword. Текст также можно вставить напрямую. На сайте указаны актуальные пакеты и отдельные инструкции для тестовой установки.",
    "restricted": "Можно вставить текст до 240 000 единиц UTF-16 и выбрать часть для разбора. Захват страницы ограничен выбранным фрагментом до 12 000 единиц; поля ввода, пароли и редактируемые области не извлекаются.",
    "demo": "Готовые примеры доступны без модели. Словарь требует интернет. Открытая страница на iPhone не является установленным расширением Safari и не получает другие вкладки.",
    "privacyLink": "Данные и разрешения расширения",
    "privacyIntro": "beforeword помогает рассмотреть выбранный или вставленный текст. Когда вы наводите указатель или выбираете текст, запрос к модели не отправляется. Панель браузера, контекстное меню и значок beforeword получают или показывают текст без запроса модели. Чтобы отправить показанный фрагмент, нажмите «Рассмотреть запись» в панели или Ctrl/Cmd+Enter в её поле текста. Отдельное действие словаря передаёт выбранное слово Викисловарю.",
    "privacyStatus": "Расширение Chrome 0.6.0 · Обновлено 20 декабря 2026 года. Эта политика относится к расширению, включая необязательные разборы ИИ и словарь. У главного сайта отдельная политика данных.",
    "savedTitle": "В браузере",
    "savedSelection": "Для каждого окна браузера расширение хранит последний выбранный фрагмент отдельно. В этом же окне его можно снова открыть в панели. Копия удаляется при замене, сбросе, закрытии окна браузера или завершении сеанса. Хранятся адрес сайта без пути и параметров, а также, если они есть, сведения о вкладке и позиции фрагмента. Если временное хранилище недоступно, копия остаётся в памяти и может исчезнуть при закрытии панели.",
    "savedSession": "Временный токен beforeword создаётся для явно запрошенного вводного разбора и истекает на сервере через 24 часа. Отдельный случайный идентификатор установки сохраняется локально между сессиями для учёта 8 вводных разборов. Это не имя аккаунта.",
    "savedLanguage": "Локально сохраняются языковые настройки интерфейса, справки и разбора, адреса включённых сайтов, настройки подключения модели без ключа и последнее значение лимита. Для подтверждённых условий своей модели сохраняются версия правил, профиль подключения, отмеченные условия, время и хеш SHA-256, связывающий настройки с ключом; сам ключ в постоянные настройки не записывается. Текущий текст, разборы и словарные результаты находятся в памяти панели. Скрытие или закрытие панели не гарантирует уничтожения этой памяти. beforeword не синхронизирует эти настройки через Chrome Sync.",
    "sentTitle": "Когда текст отправляется",
    "sent": "beforeword помогает рассмотреть выбранный или вставленный текст. Когда вы наводите указатель или выбираете текст, запрос к модели не отправляется. Панель браузера, контекстное меню и значок beforeword получают или показывают текст без запроса модели. Чтобы отправить показанный фрагмент, нажмите «Рассмотреть запись» в панели или Ctrl/Cmd+Enter в её поле текста. Отдельное действие словаря передаёт выбранное слово Викисловарю.",
    "sentContent": "Вводное подключение ИИ отправляет данные на api.beforeword.xyz. Создание сессии передаёт идентификатор установки и версию учёта лимита без выбранного текста. Разбор передаёт фрагмент, язык и сведения о формате вместе с временным токеном сессии. Сервер добавляет инструкцию beforeword и отправляет запрос модели в OpenAI.",
    "sentOrigin": "Адрес исходной страницы не добавляется к запросу модели. URL или личные сведения внутри фрагмента остаются частью фрагмента. Идентификатор установки и токен сессии не пересылаются OpenAI отдельными полями. Получатели сетевых запросов также получают обычные сведения о соединении, включая IP-адрес.",
    "serverTitle": "Сервер beforeword для ИИ",
    "serverPrivacy": "Приложение beforeword для ИИ не сохраняет и не журналирует фрагменты и разборы. База учёта лимита хранит хеши идентификаторов установки и токенов, идентификатор сети, полученный из адреса соединения с серверным секретом, адрес расширения, сроки, счётчики и временные резервы. Эти записи обеспечивают лимит, предотвращают параллельное превышение и защищают сервис. Хеш не гарантирует анонимность.",
    "serverLimits": "Счётчик завершённых разборов установки не сбрасывается ежедневно и не имеет автоматического срока удаления. Сессии истекают через 24 часа, временные резервы — через 2 минуты. Временные просроченные записи удаляются при последующих операциях с базой. Сброс панели не удаляет эти серверные записи и резервные копии.",
    "noTracking": "Расширение не добавляет аналитику, снятие цифрового отпечатка браузера, рекламу, внешние шрифты или загружаемый удалённо исполняемый код. Это описание расширения beforeword, а не всех сервисов и внешних сайтов, которые вы можете открыть.",
    "permissionsTitle": "Разрешения",
    "permissionTab": "Временный доступ к текущей вкладке после вызова расширения.",
    "permissionScript": "Получение обычного выделенного текста или выбранного блока страницы и показ необязательной кнопки на сайте.",
    "permissionPanel": "Интерфейс чтения в боковой панели Chrome.",
    "permissionMenu": "Команда beforeword в меню выбранного текста.",
    "permissionStorage": "Локальные настройки, ID установки, лимит и подтверждение условий своей модели; временные фрагмент, токен и личный ключ.",
    "permissionService": "Создание сессии и ознакомительный разбор только по явному действию.",
    "permissionScope": "Доступ к сайту и адресу своей модели необязателен и запрашивается для выбранных адресов. Широкие необязательные шаблоны адресов в пакете позволяют выбрать сайт или сервис; они не предоставляют доступ ко всем сайтам автоматически. Chrome запрашивает разрешение identity при подключении OpenRouter. Отключение кнопки не отзывает уже выданное разрешение — им можно управлять в настройках расширения Chrome.",
    "clearTitle": "Сброс",
    "clear": "«Сбросить» очищает текущую запись и разбор, временную копию текста в этом окне и локальный токен beforeword. ID установки, лимит, настройки своей модели и её ключ остаются. Отдельная кнопка удаления ключа убирает локально сохранённый личный ключ и сохранённое подтверждение его условий. Ключ, полученный через OpenRouter, можно также отозвать в аккаунте провайдера. Доступ к сайтам регулируется настройками расширения в браузере. Скопированные файлы и уже отправленные получателям данные существуют отдельно.",
    "demoTitle": "Предпросмотр из архива",
    "demoPrivacy": "Ручной ввод и помеченные составленные примеры ИИ остаются в памяти страницы. Их открытие не вызывает модель. Словарный поиск отправляет описанные выше явные запросы Викисловарю; это не автономный словарь.",
    "linksTitle": "Внешние ссылки",
    "links": "Ссылки на источники, лицензию и beforeword.xyz открываются по вашему действию. У Wikimedia, браузера, провайдеров моделей и хостинга собственные правила обработки данных.",
    "about": "О beforeword",
    "accessNote": "Запросы к API расходуют токены и бюджет beforeword. При доступном сервисе на установку предусмотрено 8 разборов. Этот лимит не обновляется ежедневно. Готовые примеры и дополнительный словарный поиск его не расходуют.",
    "trialTitle": "Подключение к ИИ и вводные разборы",
    "trial": "8 разборов относятся к этой установке. Сброс их не обновляет. Ошибка или некорректный результат не расходуют разбор; отмена должна дойти до сервера до завершения. Обрыв связи после завершения не отменяет учёт.",
    "ownModel": "В «Настройках» → «Подключение модели» → «Своя модель» выберите OpenAI, Claude, Gemini, Grok, OpenRouter, DeepSeek, Mistral или Groq. Добавьте ключ, затем запросите доступные вашему аккаунту модели или введите идентификатор вручную. Совместимый сервис можно настроить отдельно. Наличие модели в списке не гарантирует пригодного разбора.",
    "ownModelData": "Запрос идёт непосредственно выбранному сервису. Ключ использует сессионное хранилище, а там, где оно недоступно, — только память. Он может исчезнуть при завершении сессии браузера или закрытии контекста расширения. В постоянные настройки и на сервер beforeword ключ не поступает.",
    "savedKey": "Личный API-ключ, в том числе полученный через вход OpenRouter, находится во временном хранилище расширения или в памяти. Он не записывается в постоянные настройки, не доступен скриптам страницы и не отправляется серверу beforeword. Одна сессия браузера может включать несколько открытий панели.",
    "ownDataTitle": "Своя модель",
    "ownData": "В необязательном режиме своей модели фрагмент, язык, инструкция beforeword, выбор модели и ваш API-ключ отправляются непосредственно выбранному сервису. Если настроен идентификатор рабочего пространства Anthropic, он тоже включается. Эти запросы не проходят через сервер beforeword. Получение списка моделей передаёт ключ, но не выбранный фрагмент.",
    "permissionSite": "Кнопка и рамка блока на выбранном вами сайте.",
    "permissionModel": "Прямой запрос выбранному адресу своей модели.",
    "siteOrigin": "Адрес сайта",
    "modelOrigin": "Адрес модели",
    "accountTitle": "Подключение через аккаунт",
    "account": "Вход через OpenRouter необязателен. После вашего действия и подтверждения на его странице разрешения расширение обменивает временный код авторизации и проверочные данные на API-ключ. Cookies открытых чатов и профиль Google не используются. Ключ хранится по описанным выше временным правилам. Для остальных подключений вы предоставляете API-ключ.",
    "permissionIdentity": "Завершить подключение OpenRouter после выбранного вами входа; используется в сборке Chrome.",
    "accountLimit": "Вход на сайт чата не подключает его сессию к beforeword. Подписка на чат не заменяет предлагаемое здесь подключение через API.",
    "betaLink": "Попробовать публичную бету без установки",
    "dictionaryTitle": "Дополнительно: словарь",
    "dictionaryStep1": "Выберите слово в исходнике или введите слово либо выражение. Исходная запись остаётся неизменной.",
    "dictionaryStep2": "Откройте определения в выбранном русском или английском разделе Викисловаря. Источник и редакция доступны по ссылке. Разные значения остаются отдельными.",
    "dictionaryStep3": "Выберите слово внутри определения для следующего перехода. Путь сохраняет выбранные шаги и отмечает возвраты к прежним статьям; весь язык автоматически не разворачивается.",
    "dictionaryBoundary": "Этими словами написание объясняется в выбранном словаре. Определение тоже написано словами.",
    "dictionaryLookup": "Автоматического приведения к начальной форме и выбора «правильного» значения нет. Изменённая форма поиска показывается отдельно от исходника. Отсутствующие статьи и неподдерживаемая разметка остаются видимыми ограничениями.",
    "dictionaryPrivacyTitle": "Запросы к онлайн-словарю",
    "dictionaryPrivacy": "Выбранный запрос направляется непосредственно en.wiktionary.org/w/api.php или ru.wiktionary.org/w/api.php. Полный фрагмент, адрес страницы, ID beforeword и ключ модели в него не включаются. Запросы не передают учётные данные и referrer; Wikimedia получает запрос и обычные сетевые сведения, включая адрес соединения.",
    "dictionaryMemory": "Определения, результаты поиска и текущий путь находятся в памяти страницы; beforeword не добавляет постоянную словарную историю. Уничтожение или перезагрузка панели очищает эту память; скрытие может оставить её активной. Браузер и Wikimedia обрабатывают сетевые данные по собственным правилам.",
    "dictionaryLicense": "Текст определений извлечён из указанной редакции Викисловаря с указанием его участников и лицензии CC BY-SA 4.0. Примеры, примечания и оформление удаляются; пробелы HTML упрощаются без пересказа. По ссылке доступна полная статья с её оформлением и уведомлениями.",
    "dictionarySources": "Источники Викисловаря и обработка данных",
    "privacyPurposeTitle": "Назначение и ваш выбор",
    "privacyPurpose": "Текст обрабатывается, чтобы показать запись, предложить прочтение рядом с точными цитатами или найти выбранное слово в словаре. Перед разбором панель показывает получателя и фрагмент для отправки. Вы выбираете, запускать ли разбор кнопкой или сочетанием клавиш, какое подключение использовать и включать ли кнопку на конкретном сайте. Готовые примеры не вызывают модель.",
    "privacyOpenAITitle": "OpenAI во вводном подключении",
    "privacyOpenAI": "По сведениям OpenAI, данные API не используются для обучения, если клиент не включил такую передачу. Журналы противодействия злоупотреблениям могут содержать запросы и ответы; по умолчанию они хранятся до 30 дней, с исключениями для закона и безопасности. beforeword передаёт store:false; это не обещает нулевого хранения.",
    "privacyOpenAILink": "OpenAI · Обработка данных API",
    "privacyOwnTerms": "В списке подключений есть OpenAI, Anthropic, Google Gemini, xAI, OpenRouter, DeepSeek, Mistral, Groq и совместимый сервис по введённому вами адресу. Доступность разбора зависит от режима обработки, описанного ниже. OpenRouter может передавать запрос другому поставщику модели. Хранение, допустимая проверка безопасности человеком и оплата зависят от сервиса, маршрута, аккаунта и тарифа.",
    "privacyHostingTitle": "Хостинг и служебные записи",
    "privacyHosting": "API beforeword работает на VPS Namecheap. Технические журналы веб-сервера могут содержать IP-адрес соединения, дату и время, путь запроса, статус ответа и сведения о браузере. Для непустых журналов настроена ежедневная ротация с хранением до 14 архивов. Эти настройки не гарантируют удаления из всех резервных копий и собственных записей хостинг-провайдера; они существуют отдельно от базы учёта лимита приложения.",
    "privacyHostingLink": "Namecheap · Политика данных",
    "privacyTransport": "Внешние запросы к моделям и словарю используют HTTPS. Модель, вручную настроенная на localhost или 127.0.0.1, может использовать HTTP на вашем компьютере. Расширение не читает автоматически все вкладки или историю посещений и исключает редактируемые поля при получении текста страницы.",
    "privacyUseTitle": "Обязательство Limited Use",
    "privacyUse": "Использование данных пользователей расширения beforeword следует Chrome Web Store User Data Policy, включая требования Limited Use. beforeword использует и передаёт данные только для описанных функций чтения, необходимой работы и безопасности этих функций. beforeword не продаёт данные и не использует их для персонализированной рекламы, торговли данными или кредитных решений.",
    "privacyHuman": "beforeword допускает доступ человека только с вашим явным согласием на конкретные данные, при необходимости для безопасности или закона либо для законных внутренних операций с агрегированными и обезличенными данными. Это обязательство относится к обработке beforeword; получатели описывают собственную обработку в своих правилах.",
    "privacyUseLink": "Chrome Web Store · Limited Use",
    "privacyRecipientsTitle": "Правила получателей",
    "privacyRecipients": "Запрос получает только тот получатель, который нужен для выбранного вами действия. Для совместимого сервиса по своему адресу обратитесь к его оператору. Условия провайдеров могут меняться; ссылки ниже описывают сервисы отдельно.",
    "privacyContactTitle": "Связь и запросы об удалении",
    "privacyContact": "С вопросом об этой политике или данными, которые хранит beforeword, напишите на mail@beforeword.xyz. Укажите функцию и примерное время запроса; не присылайте API-ключи или токены сессий. По данным у выбранного провайдера модели или Wikimedia обращайтесь к соответствующему получателю. Дата изменений этой политики указывается на странице.",
    "privacyWebLink": "Эта политика на beforeword.xyz",
    "privacyModesTitle": "Режимы обработки своей модели",
    "privacyReview": "Перед отправкой фрагмента своей модели расширение требует прочитать условия конкретного подключения и явно подтвердить соответствующие настройки аккаунта. Оно не читает и независимо не проверяет настройки аккаунта провайдера. Смена провайдера, протокола, адреса, модели, рабочего пространства или ключа требует нового подтверждения. Список моделей можно получить до этой проверки: выбранному сервису передаётся ключ, но не фрагмент. После ошибки расширение не переключается автоматически на другого провайдера и не ослабляет условия запроса.",
    "privacyStandardAPIs": "Для OpenAI, Anthropic, xAI и Groq требуется подтвердить, что аккаунт не включал и не разрешал общее обучение моделей на этом материале. Эти API описывают отсутствие общего обучения по умолчанию либо без разрешения клиента. Это не означает отсутствия хранения или доступа человека: условия допускают служебную обработку, противодействие злоупотреблениям и требования закона. Обычные сроки и исключения зависят от провайдера, модели и договора; согласованные режимы нулевого хранения действуют отдельно. beforeword не обещает, что такой режим включён.",
    "privacyOpenRouter": "В каждом запросе разбора через OpenRouter требуются дальнейшие обработчики, которые OpenRouter относит к маршрутам без сбора данных с поддержкой нулевого хранения. Отдельно подтверждается отключение сохранения запросов и ответов, скидок за передачу данных или передачи для улучшения моделей, а также Broadcast и экспорта этого материала. Маршрутизация запроса не может отключить эти настройки аккаунта. OpenRouter может сохранять метаданные запросов и допускает часть временного кеширования в памяти в своей классификации нулевого хранения; это не обещание немедленного удаления всех записей по всей цепочке.",
    "privacyGemini": "Для разбора Gemini нужно подтвердить, что ключ относится к Cloud-проекту с активным биллингом, материал не передаётся через общие наборы данных или отзывы для улучшения моделей, а использование соответствует требованиям возраста, региона и профессиональной задачи. Бесплатный режим обработки для этой функции не предлагается. Платная обработка всё равно включает хранение для противодействия злоупотреблениям, обычно 55 дней, и возможную проверку отмеченного содержимого человеком по условиям Google.",
    "privacyMistral": "Для разбора Mistral требуется отключить Anonymous improvement data в Admin → Privacy. В этом выпуске разрешены только проверенные общедоступные модели mistral-small-2603, mistral-medium-3-5 и mistral-large-2512. Меняющиеся псевдонимы и модели Experimental, Labs или Preview не включены: их условия могут разрешать обучение вопреки другим настройкам. Содержимое обычных API-запросов может храниться до 30 дней после запроса для противодействия злоупотреблениям; согласованное нулевое хранение на уровне аккаунта действует отдельно.",
    "privacyDeepSeek": "DeepSeek остаётся в списке подключений и позволяет получить список моделей. Прямой разбор текста в этом выпуске отключён: документированный режим API для всего аккаунта, исключающий общее обучение на всём передаваемом материале, не установлен. Отказ от обучения на персональных данных сам по себе не устанавливает такой режим. Фрагмент для разбора в прямой API DeepSeek не отправляется.",
    "privacyCompatible": "Для удалённого совместимого сервиса нужно проверить, что его оператор и дальнейшие обработчики используют материал только для запрошенной функции и связанной безопасности, исключая общее обучение и постороннее использование. Для распознанных официальных адресов остаются проверки соответствующего провайдера. Для localhost или 127.0.0.1 нужно проверить, что сервер обрабатывает материал локально без отправки внешним поставщикам или для общего обучения. Сам локальный адрес этого не доказывает. Это ваши подтверждения об устройстве сервиса, а не техническая проверка или сертификация приватности со стороны beforeword.",
    "sampleReadingBefore": "После «моё имя» следует «эта запись — я?». Имя можно выучить и узнавать как относящееся к себе. ",
    "sampleReadingStrong": "Здесь написанное имя предложено считать тем, кого им называют.",
    "sampleReadingAfter": " Даже прочитанное как твоё, имя остаётся записью."
  }
};
  Object.assign(copy.ru,{"headline":"Слово не становится тем, что называет.","intro":"Сохраните исходный текст и сопоставьте его с добавленным пояснением. Когда вы выбираете текст, запрос к модели не отправляется.","betaLink":"Открыть Text Mode без установки расширения","releaseStatus":"Chrome 0.6.0. Исходник и добавленная запись показаны отдельно. Шесть составленных примеров открываются без модели; словарь доступен отдельно.","stepsTitle":"От исходника — к двум записям рядом.","step1Title":"Откройте исходник","step1":"Выберите текст и нажмите значок beforeword на панели браузера или вставьте текст в панель. Кнопка рядом с выбранным текстом включается отдельно для выбранного сайта.","step2Title":"Проверьте и отправьте","step2":"В панели видны исходный текст, выбранная часть и получатель. «Рассмотреть запись» или Ctrl/Cmd+Enter отправляет только выбранную часть.","step3Title":"Сопоставьте записи","step3":"Точная цитата сохранена рядом с добавленным пояснением. Посмотрите, какие слова появились и какой переход они предлагают. Ответ модели и составленный пример имеют разные подписи.","sampleReadingTitle":"Добавленное пояснение","frameLabel":"Слова Beforeword тоже записаны","frame":"«Исходник», «пояснение», «запись» и «называет» состоят из начертаний. Они входят в тот же разбор.","limits":"Пояснение добавляет слова к выбранной записи. Оно не восстанавливает мысли или прочтение человека. Исходник остаётся отдельно; слова Beforeword рассматриваются так же."});
  Object.assign(copy.en,{"headline":"A word does not become what it names.","intro":"Keep the source text and compare it with the added explanation. Selecting text alone sends nothing.","betaLink":"Open Text Mode without installing the extension","releaseStatus":"Chrome 0.6.0. The source and added writing are shown separately. Six constructed examples open without a model; the dictionary is separate.","stepsTitle":"From a source to two records side by side.","step1Title":"Open the source","step1":"Select text and open Beforeword from the browser toolbar, or paste text into the panel. Button next to selected text can be enabled separately for a chosen site.","step2Title":"Check, then send","step2":"The panel shows the source, selected passage and recipient. “Examine writing” or Ctrl/Cmd+Enter sends only the selected passage.","step3Title":"Compare the writing","step3":"An exact excerpt stays beside the added explanation. Look at the words that appeared and the connection they propose. Model responses and constructed examples have distinct labels.","sampleReadingTitle":"Added explanation","frameLabel":"Beforeword’s words are written too","frame":"“Source,” “explanation,” “writing” and “names” consist of written marks. They are examined in the same way.","limits":"The explanation adds words beside the selected writing. It does not reconstruct a person’s thoughts or reading. The source stays separate; Beforeword’s words are examined too."});
  copy.ru.privacyComparison='«Сравнить два текста» работает на устройстве. При закрытии сравнения оба его поля очищаются. Исходник остаётся в панели. Сравнение не отправляет запросов модели.';
  copy.en.privacyComparison='Compare two texts works on this device. Closing the comparison clears its two fields. The original source stays in the panel. The comparison never requests a model response.';
  function browserLanguage() {
    try { return globalThis.chrome?.i18n?.getUILanguage?.() || globalThis.navigator?.language || 'en'; }
    catch { return globalThis.navigator?.language || 'en'; }
  }
  function preferredTag(value) {
    if (!value || typeof value !== 'string' || value.length > 128 || value === 'auto') return 'auto';
    try { return Intl.getCanonicalLocales(value.replaceAll('_', '-'))[0] || 'auto'; }
    catch { return 'auto'; }
  }
  function displayLocale(value) {
    const preference = preferredTag(value);
    return preference === 'auto' ? preferredTag(browserLanguage()) : preference;
  }
  function resolvedLanguage(value) {
    return displayLocale(value).split('-')[0] === 'ru' ? 'ru' : 'en';
  }
  const picker = document.getElementById('interface-language');
  const notice = document.getElementById('language-notice');
  const storage = globalThis.chrome?.storage?.local;
  let current = 'auto', panelChoice = 'auto', version = 0;
  function render(value) {
    current = ['ru','en'].includes(value) ? value : 'auto';
    const language = resolvedLanguage(current === 'auto' ? panelChoice : current);
    document.documentElement.lang = language;
    document.title = copy[language][document.body.dataset.page === 'privacy' ? 'privacyTitle' : 'title'];
    document.querySelectorAll('[data-copy]').forEach(element => {
      const value = copy[language][element.dataset.copy];
      if (typeof value === 'string') element.textContent = value;
    });
    document.querySelectorAll('[data-beta-link]').forEach(link => { link.href = language === 'ru' ? 'https://beforeword.xyz/text-mode/' : 'https://beforeword.xyz/text-mode/en/'; });
    const ru = language === 'ru';
    const label = ru ? 'Язык справки' : 'Help language';
    document.querySelector('.locale-label').textContent = label;
    picker.title = label;
    const auto = picker.querySelector('option[value="auto"]');
    auto.textContent = ru ? 'Автоматически' : 'Automatic';
    auto.title = ru ? 'По языку интерфейса. Если перевода нет, откроется английская версия.' : 'Follow the interface language. When unavailable, use English.';
    const choice = current === 'auto' ? 'auto' : language;
    picker.querySelector('option[value="' + choice + '"]').selected = true;
  }
  function warn(write) {
    notice.textContent = document.documentElement.lang === 'ru'
      ? write ? 'Язык изменён только на этой странице. Сохранить выбор не удалось.' : 'Не удалось прочитать настройки языка. Используется язык браузера, если доступен.'
      : write ? 'Language changed on this page only. Your choice could not be saved.' : 'Language settings unavailable. Using the browser language where supported.';
    notice.hidden = false;
  }
  async function load() {
    const token = ++version;
    if (!storage?.get) return;
    try {
      const saved = await storage.get(['language', 'helpLanguage']);
      if (token === version) {
        panelChoice = preferredTag(saved?.language);
        render(saved?.helpLanguage);
      }
    } catch { if (token === version) warn(false); }
  }
  function changed(changes, area) {
    if (area && area !== 'local') return;
    if (!Object.hasOwn(changes, 'language') && !Object.hasOwn(changes, 'helpLanguage')) return;
    if (changes.language) panelChoice = preferredTag(changes.language.newValue);
    if (changes.helpLanguage) {
      ++version;
      notice.hidden = true;
      render(changes.helpLanguage.newValue);
    } else if (current === 'auto') {
      render('auto');
      void load();
    }
  }
  picker.addEventListener('change', async () => {
    const next = picker.value;
    if (!['auto', 'en', 'ru'].includes(next)) return;
    const token = ++version;
    notice.hidden = true;
    render(next);
    try {
      if (!storage?.set) throw new Error('Local storage unavailable');
      await storage.set({helpLanguage: next});
    } catch { if (token === version) warn(true); }
  });
  if (storage?.onChanged?.addListener) storage.onChanged.addListener(changed);
  else globalThis.chrome?.storage?.onChanged?.addListener?.(changed);
  globalThis.addEventListener?.('languagechange', () => { if (current === 'auto') render(current); });
  globalThis.addEventListener?.('pageshow', event => { if (event.persisted) void load(); });
  render('auto');
  void load();
})();

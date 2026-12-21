/* A local, prepared walkthrough. No provider, source or report state is used. */
(function (root) {
  'use strict';
  let sequence = 0;
  const COPY = {
    ru: {
      title:'Как сравнить текст и пояснение',steps:'Шаги',path:['Выделите текст','Нажмите значок справа',null,'Рассмотрите прочтение'],source:'Письменная форма',phrase:'д о в е р и е',context:'Выученная письменная форма остаётся написанным. Рядом добавлено короткое прочтение.',
      idle:'1. Выделите фразу или нажмите на неё.',selected:'2. Нажмите значок beforeword справа.',
      panel:'3. В открывшейся панели нажмите «{analyze}».',note:'4. Сопоставьте цитату и добавленное прочтение.',
      phraseLabel:'Выделить фразу «д о в е р и е»',open:'Открыть beforeword',analyze:'Рассмотреть запись',
      panelTitle:'Панель beforeword',panelHelp:'В панели появится выбранный текст.',result:'От записи к прочтению',
      fragmentLabel:'Фрагмент записи',direction:'Предложено читать как',additionLabel:'Добавлено этим пояснением',
      links:[
        {quote:'д о в е р и е',reading:'Разделённые пробелами буквы прочитаны как выученное слово «доверие».'}
      ],
      boundary:'Эти начертания не становятся доверием, когда слово прочитано.',placeholder:'Здесь появятся точная цитата и короткое прочтение рядом.',
      prepared:'Готовый пример · без запроса к ИИ',try:'Попробовать',replay:'Повторить показ',skip:'Показать результат',
      whole:'В этом примере разбирается вся фраза «д о в е р и е».',help:'Можно выделить мышью, нажать на фразу или использовать Enter.',
    },
    en: {
      title:'How to compare a passage with a reading',steps:'Steps',path:['Select text','Tap beforeword on the right',null,'Examine the reading'],source:'Written form',phrase:'t r u s t',context:'The learned written form remains writing. A short proposed reading is added beside it.',
      idle:'1. Select the phrase, or tap it.',selected:'2. Tap the beforeword symbol on the right.',
      panel:'3. In the panel that opens, choose “{analyze}”.',note:'4. Compare the excerpt and the added reading.',
      phraseLabel:'Select the phrase “t r u s t”',open:'Open beforeword',analyze:'Examine writing',
      panelTitle:'beforeword panel',panelHelp:'The selected text appears in the panel.',result:'From writing to a proposed reading',
      fragmentLabel:'Source fragment',direction:'Proposed reading',additionLabel:'Wording added here',
      links:[
        {quote:'t r u s t',reading:'The separated letters are read as the learned word “trust”.'}
      ],
      boundary:'These marks do not become trust when the word is read.',placeholder:'An exact excerpt and a short proposed reading will appear together.',
      prepared:'Prepared example · no AI request',try:'Try it',replay:'Replay',skip:'Show the result',
      whole:'This example uses the whole phrase “t r u s t”.',help:'Select with a mouse, tap the phrase, or press Enter.',
    },
    "es": {
      "title": "Cómo comparar un texto con una lectura",
      "steps": "Pasos",
      "path": [
        "Selecciona el texto",
        "Pulsa el icono de la derecha",
        null,
        "Examina la lectura"
      ],
      "source": "Forma escrita",
      "phrase": "c o n f i a n z a",
      "context": "La forma escrita que aprendiste a leer sigue siendo escritura. A su lado se añade una breve propuesta de lectura.",
      "idle": "1. Selecciona la palabra o tócala.",
      "selected": "2. Pulsa el icono de beforeword a la derecha.",
      "panel": "3. En el panel que se abre, pulsa «{analyze}».",
      "note": "4. Compara la cita con la lectura añadida.",
      "phraseLabel": "Seleccionar «c o n f i a n z a»",
      "open": "Abrir beforeword",
      "panelTitle": "Panel de beforeword",
      "panelHelp": "El texto seleccionado aparece en el panel.",
      "result": "De lo escrito a una lectura propuesta",
      "fragmentLabel": "Fragmento del texto",
      "direction": "Lectura propuesta",
      "additionLabel": "Lo que añade esta explicación",
      "boundary": "Al leer la palabra, estos trazos no se convierten en confianza.",
      "placeholder": "Aquí verás la cita exacta junto a una breve propuesta de lectura.",
      "prepared": "Ejemplo preparado · sin solicitud a la IA",
      "try": "Probar",
      "replay": "Volver a ver",
      "skip": "Ver el resultado",
      "whole": "Este ejemplo usa la palabra completa «c o n f i a n z a».",
      "help": "Selecciona con el ratón, toca la palabra o pulsa Intro.",
      "analyze": "Analizar texto",
      "links": [
        {
          "quote": "c o n f i a n z a",
          "reading": "Estas letras separadas por espacios se leen como la palabra aprendida «confianza»."
        }
      ]
    },
    "fr": {
      "title": "Comparer un texte à la lecture qui en est proposée",
      "steps": "Étapes",
      "path": [
        "Sélectionnez le texte",
        "Touchez l’icône à droite",
        null,
        "Examinez la lecture"
      ],
      "source": "Forme écrite",
      "phrase": "c o n f i a n c e",
      "context": "La forme que vous avez appris à lire reste de l’écrit. Une courte proposition de lecture s’y ajoute.",
      "idle": "1. Sélectionnez le mot ou touchez-le.",
      "selected": "2. Touchez l’icône beforeword à droite.",
      "panel": "3. Dans le panneau qui s’ouvre, choisissez « {analyze} ».",
      "note": "4. Comparez la citation à la lecture ajoutée.",
      "phraseLabel": "Sélectionner « c o n f i a n c e »",
      "open": "Ouvrir beforeword",
      "panelTitle": "Panneau beforeword",
      "panelHelp": "Le texte sélectionné apparaît dans le panneau.",
      "result": "De l’écrit à une proposition de lecture",
      "fragmentLabel": "Extrait du texte",
      "direction": "Lecture proposée",
      "additionLabel": "Ce que cette explication ajoute",
      "boundary": "Quand on lit ce mot, ces tracés ne deviennent pas la confiance.",
      "placeholder": "La citation exacte et une brève proposition de lecture apparaîtront ici, côte à côte.",
      "prepared": "Exemple préparé · aucune requête à l’IA",
      "try": "Essayer",
      "replay": "Revoir",
      "skip": "Voir le résultat",
      "whole": "Cet exemple porte sur le mot entier « c o n f i a n c e ».",
      "help": "Sélectionnez le mot à la souris, touchez-le ou appuyez sur Entrée.",
      "analyze": "Analyser le texte",
      "links": [
        {
          "quote": "c o n f i a n c e",
          "reading": "Ces lettres séparées par des espaces se lisent comme le mot « confiance » qu’on a appris."
        }
      ]
    },
    "de": {
      "title": "Einen Text mit einer Lesart vergleichen",
      "steps": "Schritte",
      "path": [
        "Text markieren",
        "Rechts auf das Symbol tippen",
        null,
        "Lesart prüfen"
      ],
      "source": "Schriftform",
      "phrase": "V e r t r a u e n",
      "context": "Die Schriftform, die du lesen gelernt hast, bleibt Geschriebenes. Daneben steht eine kurze mögliche Lesart.",
      "idle": "1. Markiere das Wort oder tippe darauf.",
      "selected": "2. Tippe rechts auf das beforeword-Symbol.",
      "panel": "3. Wähle im geöffneten Bereich „{analyze}“.",
      "note": "4. Vergleiche das Zitat mit der hinzugefügten Lesart.",
      "phraseLabel": "„V e r t r a u e n“ markieren",
      "open": "beforeword öffnen",
      "panelTitle": "beforeword-Bereich",
      "panelHelp": "Hier erscheint der markierte Text.",
      "result": "Vom Geschriebenen zu einer möglichen Lesart",
      "fragmentLabel": "Textausschnitt",
      "direction": "Vorgeschlagene Lesart",
      "additionLabel": "Was die Erklärung hinzufügt",
      "boundary": "Beim Lesen dieses Wortes werden die Schriftzeichen nicht zu Vertrauen.",
      "placeholder": "Hier erscheinen das genaue Zitat und eine kurze Lesart nebeneinander.",
      "prepared": "Vorbereitetes Beispiel · keine KI-Anfrage",
      "try": "Ausprobieren",
      "replay": "Noch einmal zeigen",
      "skip": "Ergebnis anzeigen",
      "whole": "Dieses Beispiel verwendet das ganze Wort „V e r t r a u e n“.",
      "help": "Markiere das Wort mit der Maus, tippe darauf oder drücke die Eingabetaste.",
      "analyze": "Text analysieren",
      "links": [
        {
          "quote": "V e r t r a u e n",
          "reading": "Die durch Leerzeichen getrennten Buchstaben lesen wir als das erlernte Wort „Vertrauen“."
        }
      ]
    },
    "it": {
      "title": "Come confrontare un testo con una lettura",
      "steps": "Passaggi",
      "path": [
        "Seleziona il testo",
        "Tocca l’icona a destra",
        null,
        "Esamina la lettura"
      ],
      "source": "Forma scritta",
      "phrase": "f i d u c i a",
      "context": "La forma scritta che hai imparato a leggere resta scrittura. Accanto si aggiunge una breve proposta di lettura.",
      "idle": "1. Seleziona la parola o toccala.",
      "selected": "2. Tocca l’icona di beforeword a destra.",
      "panel": "3. Nel pannello che si apre, scegli «{analyze}».",
      "note": "4. Confronta la citazione con la lettura aggiunta.",
      "phraseLabel": "Seleziona «f i d u c i a»",
      "open": "Apri beforeword",
      "panelTitle": "Pannello di beforeword",
      "panelHelp": "Il testo selezionato appare nel pannello.",
      "result": "Dallo scritto a una proposta di lettura",
      "fragmentLabel": "Frammento del testo",
      "direction": "Lettura proposta",
      "additionLabel": "Che cosa aggiunge questa spiegazione",
      "boundary": "Quando leggiamo la parola, questi segni non diventano fiducia.",
      "placeholder": "Qui vedrai la citazione esatta accanto a una breve proposta di lettura.",
      "prepared": "Esempio già pronto · nessuna richiesta all’IA",
      "try": "Prova",
      "replay": "Rivedi",
      "skip": "Mostra il risultato",
      "whole": "L’esempio riguarda l’intera parola «f i d u c i a».",
      "help": "Seleziona con il mouse, tocca la parola o premi Invio.",
      "analyze": "Analizza il testo",
      "links": [
        {
          "quote": "f i d u c i a",
          "reading": "Queste lettere separate da spazi si leggono come la parola «fiducia» che abbiamo imparato."
        }
      ]
    },
    "pt": {
      "title": "Como comparar um texto com uma leitura",
      "steps": "Etapas",
      "path": [
        "Selecione o texto",
        "Toque no ícone à direita",
        null,
        "Examine a leitura"
      ],
      "source": "Forma escrita",
      "phrase": "c o n f i a n ç a",
      "context": "A forma escrita que você aprendeu a ler continua sendo escrita. Ao lado, acrescenta-se uma breve proposta de leitura.",
      "idle": "1. Selecione a palavra ou toque nela.",
      "selected": "2. Toque no ícone do beforeword à direita.",
      "panel": "3. No painel que se abre, escolha “{analyze}”.",
      "note": "4. Compare a citação com a leitura acrescentada.",
      "phraseLabel": "Selecionar “c o n f i a n ç a”",
      "open": "Abrir o beforeword",
      "panelTitle": "Painel do beforeword",
      "panelHelp": "O texto selecionado aparece no painel.",
      "result": "Da escrita a uma proposta de leitura",
      "fragmentLabel": "Trecho do texto",
      "direction": "Leitura proposta",
      "additionLabel": "O que esta explicação acrescenta",
      "boundary": "Ao lermos a palavra, esses traços não se transformam em confiança.",
      "placeholder": "A citação exata aparecerá aqui ao lado de uma breve proposta de leitura.",
      "prepared": "Exemplo pronto · sem solicitação à IA",
      "try": "Experimentar",
      "replay": "Ver de novo",
      "skip": "Ver resultado",
      "whole": "Este exemplo usa a palavra inteira “c o n f i a n ç a”.",
      "help": "Selecione com o mouse, toque na palavra ou pressione Enter.",
      "analyze": "Analisar texto",
      "links": [
        {
          "quote": "c o n f i a n ç a",
          "reading": "Lemos essas letras separadas por espaços como a palavra “confiança”, que aprendemos a ler."
        }
      ]
    },
    "uk": {
      "title": "Як зіставити текст із прочитанням",
      "steps": "Кроки",
      "path": [
        "Виділіть текст",
        "Натисніть значок праворуч",
        null,
        "Розгляньте прочитання"
      ],
      "source": "Письмова форма",
      "phrase": "д о в і р а",
      "context": "Навіть коли ви навчилися читати написане, воно залишається написаним. Поруч додано короткий варіант прочитання.",
      "idle": "1. Виділіть слово або натисніть на нього.",
      "selected": "2. Натисніть значок beforeword праворуч.",
      "panel": "3. На панелі, що відкриється, виберіть «{analyze}».",
      "note": "4. Зіставте цитату й додане прочитання.",
      "phraseLabel": "Виділити «д о в і р а»",
      "open": "Відкрити beforeword",
      "panelTitle": "Панель beforeword",
      "panelHelp": "На панелі з’явиться виділений текст.",
      "result": "Від запису до запропонованого прочитання",
      "fragmentLabel": "Фрагмент запису",
      "direction": "Запропоноване прочитання",
      "additionLabel": "Що додає це пояснення",
      "boundary": "Коли слово читають, ці накреслення не стають довірою.",
      "placeholder": "Тут поруч з’являться точна цитата й короткий варіант прочитання.",
      "prepared": "Готовий приклад · без запиту до ШІ",
      "try": "Спробувати",
      "replay": "Повторити показ",
      "skip": "Показати результат",
      "whole": "У прикладі розглянуто все слово «д о в і р а».",
      "help": "Виділіть слово мишею, натисніть на нього або скористайтеся клавішею Enter.",
      "analyze": "Розібрати текст",
      "links": [
        {
          "quote": "д о в і р а",
          "reading": "Розділені пробілами літери прочитано як вивчене слово «довіра»."
        }
      ]
    },
    "pl": {
      "title": "Jak porównać tekst z jego odczytaniem",
      "steps": "Kroki",
      "path": [
        "Zaznacz tekst",
        "Kliknij ikonę po prawej",
        null,
        "Sprawdź odczytanie"
      ],
      "source": "Forma pisana",
      "phrase": "z a u f a n i e",
      "context": "Forma pisana pozostaje zapisem także wtedy, gdy umiemy ją odczytać. Obok dodano krótką propozycję odczytania.",
      "idle": "1. Zaznacz słowo lub go dotknij.",
      "selected": "2. Kliknij ikonę beforeword po prawej stronie.",
      "panel": "3. W otwartym panelu wybierz „{analyze}”.",
      "note": "4. Porównaj cytat z dodaną propozycją odczytania.",
      "phraseLabel": "Zaznacz „z a u f a n i e”",
      "open": "Otwórz beforeword",
      "panelTitle": "Panel beforeword",
      "panelHelp": "Zaznaczony tekst pojawi się w panelu.",
      "result": "Od zapisu do propozycji odczytania",
      "fragmentLabel": "Fragment zapisu",
      "direction": "Proponowane odczytanie",
      "additionLabel": "Co dodaje to objaśnienie",
      "boundary": "Kiedy czytamy to słowo, zapisane znaki nie stają się zaufaniem.",
      "placeholder": "Tutaj obok dokładnego cytatu pojawi się krótka propozycja odczytania.",
      "prepared": "Gotowy przykład · bez zapytania do AI",
      "try": "Wypróbuj",
      "replay": "Odtwórz ponownie",
      "skip": "Pokaż wynik",
      "whole": "Przykład obejmuje całe słowo „z a u f a n i e”.",
      "help": "Zaznacz słowo myszą, dotknij go lub naciśnij Enter.",
      "analyze": "Analizuj tekst",
      "links": [
        {
          "quote": "z a u f a n i e",
          "reading": "Litery oddzielone spacjami odczytujemy jako słowo „zaufanie”, którego się nauczyliśmy."
        }
      ]
    },
    "tr": {
      "title": "Metin ve önerilen okuma nasıl karşılaştırılır?",
      "steps": "Adımlar",
      "path": [
        "Metni seç",
        "Sağdaki simgeye dokun",
        null,
        "Önerilen okumayı incele"
      ],
      "source": "Yazılı biçim",
      "phrase": "g ü v e n",
      "context": "Okumayı öğrendiğin yazılı biçim, yazı olarak kalır. Yanına kısa bir okuma önerisi eklenir.",
      "idle": "1. Sözcüğü seç veya üzerine dokun.",
      "selected": "2. Sağdaki beforeword simgesine dokun.",
      "panel": "3. Açılan panelde “{analyze}” düğmesine dokun.",
      "note": "4. Alıntıyla eklenen okuma önerisini karşılaştır.",
      "phraseLabel": "“g ü v e n” sözcüğünü seç",
      "open": "beforeword’ü aç",
      "panelTitle": "beforeword paneli",
      "panelHelp": "Seçtiğin metin panelde görünür.",
      "result": "Yazıdan önerilen okumaya",
      "fragmentLabel": "Metin parçası",
      "direction": "Önerilen okuma",
      "additionLabel": "Açıklamanın ekledikleri",
      "boundary": "Sözcüğü okuduğumuzda bu yazı işaretleri güvene dönüşmez.",
      "placeholder": "Alıntının aynısı ve kısa bir okuma önerisi burada yan yana görünür.",
      "prepared": "Hazır örnek · yapay zekâya istek gönderilmez",
      "try": "Dene",
      "replay": "Yeniden oynat",
      "skip": "Sonucu göster",
      "whole": "Bu örnekte “g ü v e n” sözcüğünün tamamı ele alınıyor.",
      "help": "Fareyle seç, sözcüğe dokun veya Enter tuşuna bas.",
      "analyze": "Metni analiz et",
      "links": [
        {
          "quote": "g ü v e n",
          "reading": "Aralarında boşluk olan bu harfleri, daha önce öğrendiğimiz “güven” sözcüğü olarak okuruz."
        }
      ]
    },
    "th": {
      "title": "วิธีเปรียบเทียบข้อความกับการตีความที่เสนอ",
      "steps": "ขั้นตอน",
      "path": [
        "เลือกข้อความ",
        "แตะไอคอนด้านขวา",
        null,
        "ดูการตีความ"
      ],
      "source": "สิ่งที่เขียนไว้",
      "phrase": "ความไว้วางใจ",
      "context": "แม้จะเรียนรู้วิธีอ่านแล้ว ตัวเขียนก็ยังเป็นตัวเขียน ข้างกันมีคำอธิบายสั้น ๆ ว่าอาจอ่านข้อความนี้อย่างไร",
      "idle": "1. เลือกคำหรือแตะที่คำ",
      "selected": "2. แตะไอคอน beforeword ทางขวา",
      "panel": "3. ในแผงที่เปิดขึ้น ให้เลือก “{analyze}”",
      "note": "4. เทียบข้อความที่ยกมากับการตีความที่เพิ่มเข้ามา",
      "phraseLabel": "เลือกคำว่า “ความไว้วางใจ”",
      "open": "เปิด beforeword",
      "panelTitle": "แผง beforeword",
      "panelHelp": "ข้อความที่เลือกจะปรากฏในแผง",
      "result": "จากตัวเขียนสู่การตีความที่เสนอ",
      "fragmentLabel": "ส่วนหนึ่งของข้อความ",
      "direction": "การตีความที่เสนอ",
      "additionLabel": "สิ่งที่คำอธิบายนี้เพิ่มเข้ามา",
      "boundary": "เมื่ออ่านคำนี้ ตัวอักษรเหล่านี้ไม่ได้กลายเป็นความไว้วางใจ",
      "placeholder": "ข้อความที่ยกมาตามต้นฉบับจะปรากฏคู่กับการตีความสั้น ๆ ที่นี่",
      "prepared": "ตัวอย่างที่เตรียมไว้ · ไม่มีการส่งคำขอไปยัง AI",
      "try": "ลองทำเอง",
      "replay": "ดูอีกครั้ง",
      "skip": "ดูผลลัพธ์",
      "whole": "ตัวอย่างนี้ใช้คำว่า “ความไว้วางใจ” ทั้งคำ",
      "help": "ใช้เมาส์เลือก แตะที่คำ หรือกด Enter",
      "analyze": "วิเคราะห์ข้อความ",
      "links": [
        {
          "quote": "ความไว้วางใจ",
          "reading": "เราอ่านตัวอักษรที่เขียนเรียงกันนี้ว่า “ความไว้วางใจ” ตามที่ได้เรียนมา"
        }
      ]
    },
    "ar": {
      "title": "كيف تقارن النص بالقراءة المقترحة؟",
      "steps": "الخطوات",
      "path": [
        "حدّد النص",
        "اضغط على الرمز إلى اليسار",
        null,
        "تأمّل القراءة المقترحة"
      ],
      "source": "الشكل المكتوب",
      "phrase": "ثقة",
      "context": "يظلّ الشكل الذي تعلّمت قراءته كتابةً. وإلى جانبه تُضاف قراءة قصيرة مقترحة.",
      "idle": "1. حدّد الكلمة أو اضغط عليها.",
      "selected": "2. اضغط على رمز beforeword إلى اليسار.",
      "panel": "3. في اللوحة التي تفتح، اختر «{analyze}».",
      "note": "4. قارن الاقتباس بالقراءة المضافة إليه.",
      "phraseLabel": "تحديد كلمة «ثقة»",
      "open": "فتح beforeword",
      "panelTitle": "لوحة beforeword",
      "panelHelp": "يظهر النص المحدّد في اللوحة.",
      "result": "من المكتوب إلى قراءة مقترحة",
      "fragmentLabel": "مقطع من النص",
      "direction": "القراءة المقترحة",
      "additionLabel": "ما يضيفه هذا الشرح",
      "boundary": "حين نقرأ الكلمة، لا تصير هذه الحروف ثقةً.",
      "placeholder": "سيظهر هنا الاقتباس بحروفه وإلى جانبه قراءة قصيرة مقترحة.",
      "prepared": "مثال مُعدّ مسبقًا · لا يُرسَل طلب إلى الذكاء الاصطناعي",
      "try": "جرّب بنفسك",
      "replay": "أعد العرض",
      "skip": "اعرض النتيجة",
      "whole": "يتناول المثال كلمة «ثقة» كاملةً.",
      "help": "حدّد الكلمة بالفأرة أو اضغط عليها أو على مفتاح الإدخال.",
      "analyze": "تحليل النص",
      "links": [
        {
          "quote": "ثقة",
          "reading": "نقرأ هذه الحروف المكتوبة على أنها كلمة «ثقة» التي تعلّمناها."
        }
      ]
    },
    "he": {
      "title": "איך משווים בין טקסט לקריאה המוצעת שלו?",
      "steps": "שלבים",
      "path": [
        "סימון הטקסט",
        "לחיצה על הסמל משמאל",
        null,
        "בחינת הקריאה המוצעת"
      ],
      "source": "הצורה הכתובה",
      "phrase": "א מ ו ן",
      "context": "הצורה שלמדנו לקרוא נשארת כתב. לצדה מתווספת הצעה קצרה לקריאת הכתוב.",
      "idle": "1. סמנו את המילה או לחצו עליה.",
      "selected": "2. לחצו על הסמל של beforeword משמאל.",
      "panel": "3. בחלונית שנפתחת בחרו באפשרות ״{analyze}״.",
      "note": "4. השוו את הציטוט לקריאה שנוספה לו.",
      "phraseLabel": "סימון המילה ״א מ ו ן״",
      "open": "פתיחת beforeword",
      "panelTitle": "חלונית beforeword",
      "panelHelp": "הטקסט שסימנתם מופיע בחלונית.",
      "result": "מהכתוב לקריאה המוצעת",
      "fragmentLabel": "קטע מהטקסט",
      "direction": "הקריאה המוצעת",
      "additionLabel": "מה ההסבר הזה מוסיף",
      "boundary": "כשקוראים את המילה, הסימנים הכתובים האלה אינם הופכים לאמון.",
      "placeholder": "כאן יופיעו הציטוט המדויק ולצדו הצעה קצרה לקריאת הכתוב.",
      "prepared": "דוגמה מוכנה מראש · לא נשלחת בקשה לבינה מלאכותית",
      "try": "נסו בעצמכם",
      "replay": "הצגה חוזרת",
      "skip": "הצגת התוצאה",
      "whole": "הדוגמה מתייחסת למילה ״א מ ו ן״ כולה.",
      "help": "סמנו בעכבר, לחצו על המילה או הקישו Enter.",
      "analyze": "ניתוח הטקסט",
      "links": [
        {
          "quote": "א מ ו ן",
          "reading": "את האותיות המופרדות ברווחים אנחנו קוראים כמילה שלמדנו, ״אמון״."
        }
      ]
    },
    "zh-Hans": {
      "title": "如何对照原文与解读",
      "steps": "步骤",
      "path": [
        "选中文字",
        "点按右侧图标",
        null,
        "查看解读"
      ],
      "source": "书写形式",
      "phrase": "信 任",
      "context": "学会读这些文字之后，写下来的仍是文字。旁边另附一种简短的解读。",
      "idle": "1. 选中或点按这个词。",
      "selected": "2. 点按右侧的 beforeword 图标。",
      "panel": "3. 在打开的面板中选择“{analyze}”。",
      "note": "4. 对照引文和另加的解读。",
      "phraseLabel": "选中“信 任”",
      "open": "打开 beforeword",
      "panelTitle": "beforeword 面板",
      "panelHelp": "选中的文字会出现在面板中。",
      "result": "从文字到一种解读",
      "fragmentLabel": "原文片段",
      "direction": "提出的一种解读",
      "additionLabel": "这段说明添加的内容",
      "boundary": "读出这个词时，这两个字不会变成信任。",
      "placeholder": "这里将并排显示逐字引用的原文和一种简短的解读。",
      "prepared": "预设示例 · 不向 AI 发送请求",
      "try": "自己试试",
      "replay": "重新演示",
      "skip": "查看结果",
      "whole": "本例使用完整的词“信 任”。",
      "help": "用鼠标选中这个词，点按它，或按回车键。",
      "analyze": "分析文本",
      "links": [
        {
          "quote": "信 任",
          "reading": "我们把用空格隔开的这两个字读作学过的词“信任”。"
        }
      ]
    },
    "zh-Hant": {
      "title": "如何對照原文與解讀",
      "steps": "步驟",
      "path": [
        "選取文字",
        "點選右側圖示",
        null,
        "查看解讀"
      ],
      "source": "書寫形式",
      "phrase": "信 任",
      "context": "學會讀這些文字之後，寫下來的仍是文字。旁邊另附一種簡短的解讀。",
      "idle": "1. 選取或點選這個詞。",
      "selected": "2. 點選右側的 beforeword 圖示。",
      "panel": "3. 在開啟的面板中選擇「{analyze}」。",
      "note": "4. 對照引文和另加的解讀。",
      "phraseLabel": "選取「信 任」",
      "open": "開啟 beforeword",
      "panelTitle": "beforeword 面板",
      "panelHelp": "選取的文字會顯示在面板中。",
      "result": "從文字到一種解讀",
      "fragmentLabel": "原文片段",
      "direction": "提出的一種解讀",
      "additionLabel": "這段說明新增的內容",
      "boundary": "讀出這個詞時，這兩個字不會變成信任。",
      "placeholder": "這裡會並排顯示逐字引用的原文和一種簡短的解讀。",
      "prepared": "預先準備的範例 · 不會向 AI 傳送請求",
      "try": "自己試試",
      "replay": "再看一次",
      "skip": "查看結果",
      "whole": "本例使用完整的詞「信 任」。",
      "help": "用滑鼠選取這個詞、點選它，或按 Enter 鍵。",
      "analyze": "分析文字",
      "links": [
        {
          "quote": "信 任",
          "reading": "我們把用空格隔開的這兩個字讀作學過的詞「信任」。"
        }
      ]
    },
    "ja": {
      "title": "原文と読み方を比べるには",
      "steps": "手順",
      "path": [
        "文字を選択",
        "右のアイコンを押す",
        null,
        "読み方を確認"
      ],
      "source": "書かれた形",
      "phrase": "信 頼",
      "context": "読み方を覚えても、書かれた文字は文字のままです。その横に、読み方の一例を短く添えます。",
      "idle": "1. この語を選択するか、タップします。",
      "selected": "2. 右側の beforeword アイコンを押します。",
      "panel": "3. 開いたパネルで「{analyze}」を選びます。",
      "note": "4. 引用文と、そこに加えられた読み方を比べます。",
      "phraseLabel": "「信 頼」を選択",
      "open": "beforeword を開く",
      "panelTitle": "beforeword パネル",
      "panelHelp": "選択した文字がパネルに表示されます。",
      "result": "書かれた文字から、一つの読み方へ",
      "fragmentLabel": "原文の一部",
      "direction": "読み方の一例",
      "additionLabel": "この説明で加えたこと",
      "boundary": "この語を読んでも、この二文字が信頼そのものになることはありません。",
      "placeholder": "引用した原文と、読み方の短い例がここに並びます。",
      "prepared": "用意された例 · AI へのリクエストは送信されません",
      "try": "試してみる",
      "replay": "もう一度見る",
      "skip": "結果を見る",
      "whole": "この例では「信 頼」という語全体を扱います。",
      "help": "マウスで選択するか、語をタップするか、Enter キーを押してください。",
      "analyze": "テキストを分析",
      "links": [
        {
          "quote": "信 頼",
          "reading": "空白を挟んだ二つの文字を、習い覚えた「信頼」という語として読みます。"
        }
      ]
    },
    "ko": {
      "title": "원문과 해석을 비교하는 방법",
      "steps": "단계",
      "path": [
        "텍스트 선택",
        "오른쪽 아이콘 누르기",
        null,
        "해석 살펴보기"
      ],
      "source": "글로 쓴 형태",
      "phrase": "신 뢰",
      "context": "읽는 법을 배워도 적힌 글자는 여전히 글자입니다. 그 옆에 짧은 해석을 하나 덧붙입니다.",
      "idle": "1. 단어를 선택하거나 누르세요.",
      "selected": "2. 오른쪽의 beforeword 아이콘을 누르세요.",
      "panel": "3. 열린 패널에서 ‘{analyze}’를 선택하세요.",
      "note": "4. 인용한 원문과 덧붙인 해석을 비교하세요.",
      "phraseLabel": "‘신 뢰’ 선택",
      "open": "beforeword 열기",
      "panelTitle": "beforeword 패널",
      "panelHelp": "선택한 텍스트가 패널에 표시됩니다.",
      "result": "적힌 글자에서 하나의 해석으로",
      "fragmentLabel": "원문의 일부",
      "direction": "제안한 해석",
      "additionLabel": "이 설명에서 덧붙인 내용",
      "boundary": "이 단어를 읽어도 두 글자가 신뢰 그 자체가 되지는 않습니다.",
      "placeholder": "원문을 그대로 인용한 부분과 짧은 해석이 여기에 나란히 표시됩니다.",
      "prepared": "미리 준비한 예시 · AI에 요청을 보내지 않습니다",
      "try": "직접 해 보기",
      "replay": "다시 보기",
      "skip": "결과 보기",
      "whole": "이 예시에서는 ‘신 뢰’라는 단어 전체를 다룹니다.",
      "help": "마우스로 선택하거나 단어를 누르거나 Enter 키를 누르세요.",
      "analyze": "텍스트 분석",
      "links": [
        {
          "quote": "신 뢰",
          "reading": "띄어 쓴 두 글자를 우리가 배운 ‘신뢰’라는 단어로 읽습니다."
        }
      ]
    },
    "hi": {
      "title": "लिखे हुए पाठ और उसकी व्याख्या की तुलना कैसे करें",
      "steps": "चरण",
      "path": [
        "पाठ चुनें",
        "दाईं ओर का चिह्न दबाएँ",
        null,
        "व्याख्या देखें"
      ],
      "source": "लिखित रूप",
      "phrase": "भरोसा",
      "context": "जिस लिखित रूप को पढ़ना हमने सीखा है, वह लिखित रूप ही रहता है। उसके साथ एक संक्षिप्त व्याख्या जोड़ी गई है।",
      "idle": "1. शब्द चुनें या उस पर टैप करें।",
      "selected": "2. दाईं ओर beforeword के चिह्न पर टैप करें।",
      "panel": "3. खुलने वाले पैनल में “{analyze}” चुनें।",
      "note": "4. उद्धरण और उसके साथ जोड़ी गई व्याख्या की तुलना करें।",
      "phraseLabel": "“भरोसा” शब्द चुनें",
      "open": "beforeword खोलें",
      "panelTitle": "beforeword पैनल",
      "panelHelp": "चुना हुआ पाठ पैनल में दिखाई देगा।",
      "result": "लिखे हुए पाठ से एक प्रस्तावित व्याख्या तक",
      "fragmentLabel": "पाठ का अंश",
      "direction": "प्रस्तावित व्याख्या",
      "additionLabel": "इस व्याख्या में क्या जोड़ा गया",
      "boundary": "शब्द पढ़ने पर ये लिखित चिह्न भरोसा नहीं बन जाते।",
      "placeholder": "यहाँ मूल पाठ का हूबहू उद्धरण और उसके साथ एक संक्षिप्त व्याख्या दिखाई देगी।",
      "prepared": "पहले से तैयार उदाहरण · एआई को अनुरोध नहीं भेजा जाता",
      "try": "खुद आज़माएँ",
      "replay": "फिर से देखें",
      "skip": "नतीजा देखें",
      "whole": "इस उदाहरण में पूरा शब्द “भरोसा” लिया गया है।",
      "help": "माउस से चुनें, शब्द पर टैप करें या Enter दबाएँ।",
      "analyze": "पाठ का विश्लेषण करें",
      "links": [
        {
          "quote": "भरोसा",
          "reading": "हम इन अक्षरों को “भरोसा” पढ़ते हैं, जैसा हमने सीखा है।"
        }
      ]
    }
  };
  const supports=tag=>typeof tag==='string'&&Object.prototype.hasOwnProperty.call(COPY,tag);
  function mount(container, options = {}) {
    if (!container || typeof container.replaceChildren !== 'function') return null;
    let language = supports(options.language) ? options.language : 'en';
    let stage = 'idle', visible = options.visible !== false, played = false, playing = false, destroyed = false;
    const timers = new Set(), listeners = [], uid = `bw-guide-${++sequence}`;
    const doc = container.ownerDocument || document;
    const requireAnalyze=options.requireAnalyze!==false;
    const media = typeof root.matchMedia === 'function' ? root.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const element = (tag, className, key) => {
      const value = doc.createElement(tag); if(className)value.className=className;
      if(key)value.dataset.guide=key;
      return value;
    };
    const box=element('section','bw-guide','root');box.classList.toggle('bw-guide--compact',Boolean(options.compact));
    const heading=element('p','bw-guide-title');
    const steps=element('p','bw-guide-step','status');steps.id=`${uid}-status`;steps.setAttribute('role','status');steps.setAttribute('aria-live','polite');steps.setAttribute('aria-atomic','true');
    const path=element('ol','bw-guide-path','steps');
    const pathItems=Array.from({length:requireAnalyze?4:3},()=>element('li','bw-guide-path-item'));path.append(...pathItems);
    const columns=element('div','bw-guide-columns');
    const source=element('div','bw-guide-source');
    const sourceLabel=element('p','bw-guide-label');
    const context=element('p','bw-guide-context');
    const row=element('div','bw-guide-row');
    const phrase=element('span','bw-guide-phrase','phrase');phrase.tabIndex=0;phrase.setAttribute('role','button');phrase.setAttribute('aria-describedby',steps.id);
    const action=element('button','bw-guide-open','open');action.type='button';
    const brand=element('img','bw-guide-brand');brand.src=options.brandSrc||'assets/brand.svg';brand.alt='';brand.width=42;brand.height=42;action.append(brand);
    const cursor=element('span','bw-guide-cursor');cursor.setAttribute('aria-hidden','true');cursor.innerHTML='<svg viewBox="0 0 28 32" width="25" height="29" focusable="false"><path d="M3 2 23 20 14 21 10 29Z" fill="currentColor" stroke="var(--bw-guide-paper)" stroke-width="2" stroke-linejoin="round"/></svg>';
    row.append(phrase,action,cursor);source.append(sourceLabel,row,context);
    const result=element('div','bw-guide-result','result');result.setAttribute('aria-live','off');
    const resultLabel=element('p','bw-guide-label');resultLabel.tabIndex=-1;
    const empty=element('p','bw-guide-placeholder');
    const panel=element('div','bw-guide-panel');
    const panelHelp=element('p','bw-guide-panel-help');
    const panelPhrase=element('p','bw-guide-panel-phrase');
    const analyze=element('button','bw-guide-analyze','analyze');analyze.type='button';
    panel.append(panelHelp,panelPhrase,analyze);
    const note=element('div','bw-guide-note');
    const links=element('div','bw-guide-links');
    const linkRows=Array.from({length:1},()=>{
      const card=element('section','bw-guide-link');
      const fragmentLabel=element('p','bw-guide-field-label');
      const quote=element('q','bw-guide-quote');
      const direction=element('p','bw-guide-direction');
      const added=element('div','bw-guide-added');
      const addedLabel=element('p','bw-guide-field-label');
      const reading=element('p','bw-guide-reading');
      added.append(addedLabel,reading);card.append(fragmentLabel,quote,direction,added);links.append(card);
      return {card,fragmentLabel,quote,direction,addedLabel,reading};
    });
    const boundary=element('strong','bw-guide-boundary');linkRows[0].reading.append(boundary);note.append(links);
    result.append(resultLabel,empty,panel,note);columns.append(source,result);
    const footer=element('div','bw-guide-footer');
    const prepared=element('p','bw-guide-prepared');
    const controls=element('div','bw-guide-controls');
    const tryButton=element('button','bw-guide-control','try');tryButton.type='button';
    const replay=element('button','bw-guide-control','replay');replay.type='button';
    const skip=element('button','bw-guide-control','skip');skip.type='button';
    controls.append(tryButton,replay,skip);footer.append(prepared,controls);box.append(heading,steps,path,columns,footer);container.replaceChildren(box);
    function listen(target,type,handler){target.addEventListener(type,handler);listeners.push(()=>target.removeEventListener(type,handler));}
    function clear(){for(const id of timers)root.clearTimeout(id);timers.clear();playing=false;box.classList.remove('bw-guide--playing','bw-guide--selecting','bw-guide--at-button','bw-guide--press-analyze');}
    function later(delay,callback){const id=root.setTimeout(()=>{timers.delete(id);if(!destroyed&&visible)callback();},delay);timers.add(id);}
    function render(extra='') {
      const c=COPY[language];
      // The real button and its name in the walkthrough use the same panel label.
      const actionLabel=root.BeforewordLabels?.[language]?.analyze||c.analyze;
      const rtl=language==='ar'||language==='he';
      box.setAttribute('lang',language);
      box.setAttribute('dir',rtl?'rtl':'ltr');
      box.dataset.stage=stage;
      heading.textContent=c.title;path.setAttribute('aria-label',c.steps);
      const labels=requireAnalyze?[c.path[0],c.path[1],actionLabel,c.path[3]]:[c.path[0],c.path[1],c.path[3]],current=stage==='idle'?0:stage==='selected'?1:stage==='panel'?2:pathItems.length-1;
      pathItems.forEach((item,index)=>{item.textContent=`${index+1}. ${labels[index]}`;if(index===current)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');});
      sourceLabel.textContent=c.source;context.textContent=c.context;if(phrase.textContent!==c.phrase)phrase.textContent=c.phrase;phrase.setAttribute('aria-label',c.phraseLabel);phrase.title=c.help;
      action.setAttribute('aria-label',c.open);action.title=c.open;action.disabled=stage==='idle';action.setAttribute('aria-hidden',String(stage==='idle'));
      phrase.setAttribute('aria-pressed',String(stage!=='idle'));
      const instruction=stage==='note'&&!requireAnalyze?c.note.replace('4.','3.'):
        c[stage].replace('{analyze}',()=>actionLabel);
      steps.textContent=extra?`${extra} ${instruction}`:instruction;
      resultLabel.textContent=stage==='panel'?c.panelTitle:c.result;empty.textContent=c.placeholder;empty.hidden=stage==='panel'||stage==='note';panel.hidden=stage!=='panel';note.hidden=stage!=='note';
      panelHelp.textContent=c.panelHelp;panelPhrase.textContent=c.phrase;analyze.textContent=actionLabel;
      linkRows.forEach((row,index)=>{
        const link=c.links[index];row.fragmentLabel.textContent=c.fragmentLabel;row.quote.textContent=link.quote;
        row.direction.textContent=c.direction;row.addedLabel.textContent=c.additionLabel;row.reading.replaceChildren(doc.createTextNode(link.reading+(/^(?:zh-|ja$)/.test(language)?'':' ')),boundary);
      });boundary.textContent=c.boundary;
      prepared.textContent=c.prepared;tryButton.textContent=c.try;replay.textContent=c.replay;skip.textContent=c.skip;skip.hidden=stage==='note';
    }
    function setStage(next,extra=''){stage=next;render(extra);}
    function finish(){if(destroyed)return;clear();played=true;setStage('note');}
    function play(){
      if(destroyed||!visible||doc.hidden)return;clear();played=true;
      if(media?.matches){setStage('note');return;}
      setStage('idle');playing=true;box.classList.add('bw-guide--playing');
      later(150,()=>box.classList.add('bw-guide--selecting'));
      later(1300,()=>{box.classList.remove('bw-guide--selecting');setStage('selected');});
      later(2200,()=>box.classList.add('bw-guide--at-button'));
      later(3100,()=>{setStage(requireAnalyze?'panel':'note');box.classList.remove('bw-guide--at-button');});
      later(3900,()=>box.classList.add('bw-guide--press-analyze'));
      later(4700,()=>{box.classList.remove('bw-guide--press-analyze');setStage('note');});
      later(6200,()=>{clear();});
    }
    function userAction(){if(playing)clear();box.classList.remove('bw-guide--at-button');played=true;}
    function selectPhrase(){
      if(!visible||destroyed)return;
      userAction();let partial=false;
      const selection=typeof root.getSelection==='function'?root.getSelection():null;
      if(selection&&!selection.isCollapsed&&phrase.contains(selection.anchorNode)&&phrase.contains(selection.focusNode))partial=selection.toString()!==COPY[language].phrase;
      setStage('selected',partial?COPY[language].whole:'');
    }
    listen(phrase,'click',selectPhrase);
    listen(phrase,'keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectPhrase();}});
    listen(phrase,'pointerup',event=>{if(event.pointerType==='mouse'){const selection=root.getSelection?.();if(selection&&!selection.isCollapsed&&phrase.contains(selection.anchorNode)&&phrase.contains(selection.focusNode))selectPhrase();}});
    listen(action,'click',()=>{if(!visible||destroyed||stage==='idle')return;userAction();setStage(requireAnalyze?'panel':'note');if(requireAnalyze)analyze.focus({preventScroll:true});});
    listen(analyze,'click',()=>{if(!visible||destroyed)return;userAction();setStage('note');resultLabel.focus({preventScroll:true});});
    listen(tryButton,'click',()=>{if(!visible||destroyed)return;userAction();setStage('idle');phrase.focus({preventScroll:true});});
    listen(replay,'click',play);listen(skip,'click',()=>{if(visible&&!destroyed){finish();resultLabel.focus({preventScroll:true});}});
    listen(box,'pointerdown',()=>{if(playing)userAction();});
    listen(box,'keydown',()=>{if(playing)userAction();});
    listen(doc,'visibilitychange',()=>{if(doc.hidden&&playing)finish();else if(!doc.hidden&&visible&&options.autoPlay&&!played)play();});
    listen(doc,'selectionchange',()=>{
      if(!visible||destroyed||doc.hidden)return;
      const selection=root.getSelection?.();
      if(selection&&!selection.isCollapsed&&phrase.contains(selection.anchorNode)&&phrase.contains(selection.focusNode))selectPhrase();
    });
    if(media?.addEventListener)listen(media,'change',event=>{if(event.matches)finish();});
    render();
    if(doc.hidden||media?.matches)setStage('note');
    if(options.autoPlay&&visible&&!doc.hidden)play();
    return Object.freeze({
      play,finish,
      setVisible(next){if(destroyed)return;visible=Boolean(next);if(!visible){if(playing)finish();}else if(options.autoPlay&&!played)play();},
      setLanguage(next){if(destroyed||!supports(next)||next===language)return;clear();language=next;render();},
      destroy(){if(destroyed)return;clear();destroyed=true;for(const off of listeners)off();container.replaceChildren();}
    });
  }
  root.BeforewordGuide=Object.freeze({mount});
})(globalThis);

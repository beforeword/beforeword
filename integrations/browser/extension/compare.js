/* beforeword · Compare the strings supplied to the panel. No model or page access. */
'use strict';
((root) => {
  const LIMIT = 12000;
  const segmenter = new Intl.Segmenter('en', {granularity:'grapheme'});
  const isWord = /^[\p{L}\p{N}\p{M}]/u;
  function tokens(s) {
    const a = [];
    let lastWord = false;
    for (const {segment} of segmenter.segment(s)) {
      const word = isWord.test(segment);
      if (word && lastWord) a[a.length - 1] += segment;
      else a.push(segment);
      lastWord = word;
    }
    return a;
  }
  function compare(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string') throw new TypeError('Two strings required');
    if (a.length > LIMIT || b.length > LIMIT) throw new RangeError('Passage too long');
    const runs = [];
    function add(type, text) {
      if (!text) return;
      const prev = runs[runs.length - 1];
      if (prev && prev.type === type) prev.text += text;
      else runs.push({type, text});
    }
    if (a === b) { add('same',a); return {runs, broad:false}; }
    const x = tokens(a), y = tokens(b);
    let i=0, n=x.length, m=y.length;
    while (i<n && i<m && x[i]===y[i]) i++;
    add('same',x.slice(0,i).join(''));
    while (n>i && m>i && x[n-1]===y[m-1]) { n--; m--; }
    const w=m-i+1, h=n-i+1;
    // Bound both memory and work for unrelated inputs. Never trim or truncate a passage.
    const broad = w*h > 1250000;
    if (broad) {
      add('del',x.slice(i,n).join(''));
      add('ins',y.slice(i,m).join(''));
    } else {
      const t = new Uint16Array(w*h);
      for (let u=h-2;u>=0;--u) {
        for (let v=w-2;v>=0;--v) {
          const k=u*w+v;
          t[k] = x[u+i]===y[v+i] ? 1+t[k+w+1] : Math.max(t[k+w],t[k+1]);
        }
      }
      let u=i, v=i;
      while (u<n || v<m) {
        const k=(u-i)*w+v-i;
        if (u<n && v<m && x[u]===y[v]) { add('same',x[u++]);v++; }
        else if (v===m || (u<n && t[k+w]>=t[k+1])) add('del',x[u++]);
        else add('ins',y[v++]);
      }
    }
    add('same',x.slice(n).join(''));
    return {runs,broad};
  }
  const examples = {
  "ru": [
    [
      "Описание",
      "Я не принимаю это описание себя.",
      "Я не принимаю себя.",
      "Убрали два слова — «это описание». Все оставшиеся слова мои. А вывод чей?"
    ],
    [
      "Повторение",
      "Меня заставили сказать «Я согласен».",
      "Я согласен.",
      "Где теперь «Меня заставили сказать»? Где кавычки? Чьё согласие предлагают прочитать в том, что меня заставили повторить?"
    ],
    [
      "Расчёт",
      "Одни часы были на 17 см ниже других. Первые подняли на 33 см. Теперь они на 16 см выше вторых.",
      "Одни часы были на 17 см ниже других. Первые подняли на 33 см. Теперь они на 33 см выше вторых.",
      "−17 + 33 = 16. На 33 см часы подняли. На 16 см они оказались выше, если вторые часы остались на месте. А где в строке сами часы?"
    ],
    [
      "beforeword",
      "Слово не становится тем, что называет.",
      "Слово не становится тем, что называет.",
      "Строки совпадают. Покажи, где в них согласие того, кто их прочитал. Для beforeword исключения нет."
    ]
  ],
  "en": [
    [
      "Description",
      "I reject this description of myself.",
      "I reject myself.",
      "Take out “this description of”. Every word left is mine. Whose conclusion is it?"
    ],
    [
      "Repetition",
      "They made me say “I agree.”",
      "I agree.",
      "What happened to “They made me say” and the quotation marks? Whose consent are you being asked to read into the words I was made to repeat?"
    ],
    [
      "Calculation",
      "One clock was 17 cm below the other. It was raised 33 cm. It is now 16 cm above the other clock.",
      "One clock was 17 cm below the other. It was raised 33 cm. It is now 33 cm above the other clock.",
      "−17 + 33 = 16. The clock moved up 33 cm. If the other clock stayed put, the first is now 16 cm above it. Where in this line are the clocks themselves?"
    ],
    [
      "beforeword",
      "A word does not become what it names.",
      "A word does not become what it names.",
      "The lines match. Where in either line can you point to the reader’s agreement? That goes for beforeword too."
    ]
  ],
  "ar": [
    [
      "الوصف",
      "لا أقبل هذا الوصف لنفسي.",
      "لا أقبل نفسي.",
      "احذف «هذا الوصف» واللام من «لنفسي». صار الكلام يوحي بأنني لا أقبل نفسي. الحروف الباقية كلها لي. فلمن هذا الاستنتاج؟"
    ],
    [
      "الإجبار",
      "أجبروني على أن أقول «أنا موافق».",
      "أنا موافق.",
      "من أجبرني على قول ذلك؟ إذا حذفتَ «أجبروني على أن أقول» وعلامتَي الاقتباس، فموافقة مَن يُراد منك أن تقرأ في العبارة الباقية؟"
    ],
    [
      "الساعتان",
      "كانت إحدى الساعتين أخفض من الأخرى بـ17 سم. رفعوها 33 سم. وهي الآن أعلى من الأخرى بـ16 سم.",
      "كانت إحدى الساعتين أخفض من الأخرى بـ17 سم. رفعوها 33 سم. وهي الآن أعلى من الأخرى بـ33 سم.",
      "⁦−17 + 33 = 16⁩. رفعوا الساعة 33 سم. فإذا بقيت الأخرى في مكانها، صارت الأولى أعلى منها بـ16 سم. أين الساعتان في هذا السطر؟"
    ],
    [
      "beforeword",
      "الكلمة لا تصير ما تسمّيه.",
      "الكلمة لا تصير ما تسمّيه.",
      "السطران متطابقان. فأين فيهما موافقة من قرأهما؟ ينطبق هذا على beforeword نفسه أيضًا."
    ]
  ],
  "he": [
    [
      "התיאור",
      "אני לא מקבל את התיאור הזה של עצמי.",
      "אני לא מקבל את עצמי.",
      "מחקו את שלוש המילים ״התיאור הזה של״. עכשיו נשמע שאני לא מקבל את עצמי. כל מילה שנשארה היא שלי. ושל מי המסקנה?"
    ],
    [
      "חזרה בכפייה",
      "הכריחו אותי לומר ״אני מסכים״.",
      "אני מסכים.",
      "מי דרש ממני לומר את המילים האלה? אם מוחקים את ״הכריחו אותי לומר״ ואת המרכאות, את ההסכמה של מי מבקשים מאיתנו לקרוא במה שנשאר?"
    ],
    [
      "שני שעונים",
      "שעון אחד היה נמוך מהשני ב־17 ס״מ. הרימו אותו ב־33 ס״מ. עכשיו הוא גבוה מהשני ב־16 ס״מ.",
      "שעון אחד היה נמוך מהשני ב־17 ס״מ. הרימו אותו ב־33 ס״מ. עכשיו הוא גבוה מהשני ב־33 ס״מ.",
      "⁦−17 + 33 = 16⁩. את השעון הרימו ב־33 ס״מ. אם השעון השני נשאר במקומו, הראשון גבוה ממנו עכשיו ב־16 ס״מ. איפה שני השעונים בשורה הזאת?"
    ],
    [
      "beforeword",
      "מילה לא הופכת למה שהיא מכנה בשם.",
      "מילה לא הופכת למה שהיא מכנה בשם.",
      "שתי השורות זהות. איפה כתוב בהן שמי שקרא אותן מסכים? זה חל גם על beforeword עצמו."
    ]
  ],
  "th": [
    [
      "คำบรรยาย",
      "ฉันไม่ยอมรับคำบรรยายเกี่ยวกับตัวฉันเอง",
      "ฉันไม่ยอมรับตัวฉันเอง",
      "พอตัด “คำบรรยายเกี่ยวกับ” ออก ก็ฟังเหมือนฉันไม่ยอมรับตัวเอง คำที่เหลือเป็นคำของฉันทั้งหมด แล้วข้อสรุปเป็นของใคร?"
    ],
    [
      "การบังคับให้พูด",
      "เขาบังคับให้ฉันพูดว่า “ฉันตกลง”",
      "ฉันตกลง",
      "ใครบังคับให้ฉันพูดคำนี้? ถ้าตัด “เขาบังคับให้ฉันพูดว่า” กับเครื่องหมายคำพูดออก ที่เหลืออยู่นั้นเขาอยากให้เราอ่านว่าใครตกลง?"
    ],
    [
      "นาฬิกาสองเรือน",
      "นาฬิกาเรือนหนึ่งอยู่ต่ำกว่าอีกเรือน 17 ซม. พอยกขึ้น 33 ซม. ตอนนี้ก็อยู่สูงกว่าอีกเรือน 16 ซม.",
      "นาฬิกาเรือนหนึ่งอยู่ต่ำกว่าอีกเรือน 17 ซม. พอยกขึ้น 33 ซม. ตอนนี้ก็อยู่สูงกว่าอีกเรือน 33 ซม.",
      "−17 + 33 = 16 ยกนาฬิกาขึ้น 33 ซม. ถ้าอีกเรือนยังอยู่ที่เดิม เรือนที่ยกก็อยู่สูงกว่า 16 ซม. แล้วนาฬิกาทั้งสองเรือนอยู่ตรงไหนในบรรทัดนี้?"
    ],
    [
      "beforeword",
      "คำไม่ได้กลายเป็นสิ่งที่คำนั้นใช้เรียก",
      "คำไม่ได้กลายเป็นสิ่งที่คำนั้นใช้เรียก",
      "สองบรรทัดเหมือนกันทุกคำ ตรงไหนบอกว่าคนอ่านเห็นด้วย? คำถามนี้ใช้กับ beforeword เองด้วย"
    ]
  ],
  "hi": [
    [
      "मेरा वर्णन",
      "मैं ख़ुद के इस वर्णन को नकारता हूँ।",
      "मैं ख़ुद को नकारता हूँ।",
      "“के इस वर्णन” ये तीन शब्द हटा दिए। अब लगता है कि मैं ख़ुद को नकारता हूँ। बचे हुए सारे शब्द मेरे हैं। नतीजा किसका है?"
    ],
    [
      "ज़बरदस्ती",
      "मुझसे ज़बरदस्ती कहलवाया गया, “मैं सहमत हूँ।”",
      "मैं सहमत हूँ।",
      "ये शब्द किसने कहलवाए? ज़बरदस्ती की बात और उद्धरण के निशान हटा दें, तो बचे हुए वाक्य में किसकी सहमति पढ़ने को कहा जा रहा है?"
    ],
    [
      "दो घड़ियाँ",
      "एक घड़ी दूसरी से 17 सेमी नीचे थी। उसे 33 सेमी ऊपर उठाया गया। अब वह दूसरी से 16 सेमी ऊपर है।",
      "एक घड़ी दूसरी से 17 सेमी नीचे थी। उसे 33 सेमी ऊपर उठाया गया। अब वह दूसरी से 33 सेमी ऊपर है।",
      "−17 + 33 = 16। घड़ी को 33 सेमी उठाया गया। अगर दूसरी घड़ी अपनी जगह रही तो पहली अब उससे 16 सेमी ऊपर है। इस पंक्ति में दोनों घड़ियाँ कहाँ हैं?"
    ],
    [
      "beforeword",
      "कोई शब्द उस चीज़ में नहीं बदल जाता जिसे वह नाम देता है।",
      "कोई शब्द उस चीज़ में नहीं बदल जाता जिसे वह नाम देता है।",
      "दोनों पंक्तियाँ एक जैसी हैं। इनमें कहाँ लिखा है कि पढ़ने वाला सहमत है? यही बात ख़ुद beforeword पर भी लागू होती है।"
    ]
  ],
  "uk": [
    [
      "Опис",
      "Я не приймаю такого опису себе.",
      "Я не приймаю себе.",
      "Прибрали «такого опису». Тепер виходить, ніби я не приймаю себе. Усі слова, що залишилися, мої. А висновок чий?"
    ],
    [
      "Повторення",
      "Мене змусили сказати «Я згоден».",
      "Я згоден.",
      "Хто змусив мене це сказати? Якщо прибрати слова про примус і зняти лапки, чию згоду пропонують прочитати в тому, що лишилося?"
    ],
    [
      "Два годинники",
      "Один годинник висів на 17 см нижче за інший. Його підняли на 33 см. Тепер він на 16 см вище за інший.",
      "Один годинник висів на 17 см нижче за інший. Його підняли на 33 см. Тепер він на 33 см вище за інший.",
      "−17 + 33 = 16. На 33 см годинник підняли. На 16 см вище він опинився, якщо другий залишився на місці. А де в цьому рядку самі годинники?"
    ],
    [
      "beforeword",
      "Слово не стає тим, що називає.",
      "Слово не стає тим, що називає.",
      "Обидва рядки збігаються. Де в них згода того, хто їх прочитав? Це стосується й самого beforeword."
    ]
  ],
  "pl": [
    [
      "Opis",
      "Nie akceptuję takiego opisu siebie.",
      "Nie akceptuję siebie.",
      "Wykreśl „takiego opisu”. Teraz można przeczytać, że nie akceptuję siebie. Wszystkie słowa, które zostały, są moje. A czyj jest wniosek?"
    ],
    [
      "Powtarzanie",
      "Zmusili mnie do wypowiedzenia słów „Zgadzam się”.",
      "Zgadzam się.",
      "Kto kazał mi to powiedzieć? Jeśli usunąć słowa o przymusie i cudzysłów, czyją zgodę mamy odczytać z tego, co zostało?"
    ],
    [
      "Dwa zegary",
      "Jeden zegar wisiał o 17 cm niżej od drugiego. Podniesiono go o 33 cm. Teraz wisi o 16 cm wyżej od drugiego.",
      "Jeden zegar wisiał o 17 cm niżej od drugiego. Podniesiono go o 33 cm. Teraz wisi o 33 cm wyżej od drugiego.",
      "−17 + 33 = 16. O 33 cm podniesiono zegar. Jeśli drugi został na swoim miejscu, pierwszy wisi teraz o 16 cm wyżej od niego. A gdzie w tym wierszu są same zegary?"
    ],
    [
      "beforeword",
      "Słowo nie staje się tym, co nazywa.",
      "Słowo nie staje się tym, co nazywa.",
      "Oba wiersze są identyczne. Gdzie jest w nich zgoda osoby, która je przeczytała? Dotyczy to również samego beforeword."
    ]
  ],
  "de": [
    [
      "Beschreibung",
      "Ich lehne die Art, wie man mich beschreibt, ab.",
      "Ich lehne mich ab.",
      "Streich „die Art, wie man“ und „beschreibt,“. Plötzlich klingt es, als lehnte ich mich selbst ab. Jedes Wort, das übrig ist, stammt von mir. Von wem stammt der Schluss?"
    ],
    [
      "Nachsprechen",
      "Sie haben mich gezwungen, den Satz „Ich stimme zu“ auszusprechen.",
      "Ich stimme zu.",
      "Wer hat mich gezwungen, das zu sagen? Der Zwang und die Anführungszeichen sind aus dem Satz verschwunden. Wessen Zustimmung soll man jetzt darin lesen?"
    ],
    [
      "Die beiden Uhren",
      "Eine Uhr hing 17 cm tiefer als die andere. Man hängte sie 33 cm höher. Jetzt hängt sie 16 cm über der anderen.",
      "Eine Uhr hing 17 cm tiefer als die andere. Man hängte sie 33 cm höher. Jetzt hängt sie 33 cm über der anderen.",
      "−17 + 33 = 16. Um 33 cm wurde die Uhr nach oben versetzt. Wenn die andere Uhr an ihrem Platz blieb, beträgt der Höhenunterschied jetzt 16 cm. Wo in dieser Zeile sind die Uhren?"
    ],
    [
      "beforeword",
      "Ein Wort wird nicht zu dem, was es bezeichnet.",
      "Ein Wort wird nicht zu dem, was es bezeichnet.",
      "Die beiden Zeilen sind gleich. Wo steht, dass die Person, die sie gelesen hat, zustimmt? Das gilt auch für beforeword selbst."
    ]
  ],
  "tr": [
    [
      "Tanım",
      "Kendimi tarif etmek için kullanılan bu sözleri kabul etmiyorum.",
      "Kendimi kabul etmiyorum.",
      "“tarif etmek için kullanılan bu sözleri” çıkarınca sanki kendimi kabul etmiyormuşum gibi okunuyor. Geriye kalan her sözcük benim. Peki sonuç kimin?"
    ],
    [
      "Tekrar",
      "Beni “Kabul ediyorum” demeye zorladılar.",
      "Kabul ediyorum.",
      "Beni bu sözleri söylemeye kim zorladı? Zorlamayı anlatan sözleri ve tırnak işaretlerini kaldırınca geriye kalan cümlede kimin onayını görmemiz isteniyor?"
    ],
    [
      "İki saat",
      "Bir saat diğerinden 17 cm aşağıdaydı. Bu saati 33 cm yukarı kaldırdılar. Şimdi diğerinden 16 cm yukarıda.",
      "Bir saat diğerinden 17 cm aşağıdaydı. Bu saati 33 cm yukarı kaldırdılar. Şimdi diğerinden 33 cm yukarıda.",
      "−17 + 33 = 16. Saat 33 cm yukarı kaldırıldı. Diğer saat yerinde kaldıysa ilk saat şimdi ondan 16 cm yukarıda. Peki bu satırın neresinde saatlerin kendisi var?"
    ],
    [
      "beforeword",
      "Bir sözcük, adlandırdığı şeye dönüşmez.",
      "Bir sözcük, adlandırdığı şeye dönüşmez.",
      "İki satır aynı. Bu satırların neresinde, onları okuyan kişinin onay verdiği yazıyor? Bu soru beforeword’ün kendisi için de geçerli."
    ]
  ],
  "es": [
    [
      "La descripción",
      "No acepto que me describas así.",
      "No me acepto.",
      "El «me» ha pasado de «me describas» a «me acepto». Todas las palabras que quedan son mías. ¿De quién es la conclusión?"
    ],
    [
      "A la fuerza",
      "Me obligaron a decir «Estoy de acuerdo».",
      "Estoy de acuerdo.",
      "¿Quién me obligó a decirlo? Quita «Me obligaron a decir» y las comillas. ¿De dónde sale que yo estaba de acuerdo?"
    ],
    [
      "Los dos relojes",
      "Un reloj estaba 17 cm más abajo que el otro. Lo subieron 33 cm. Ahora está 16 cm más arriba que el otro.",
      "Un reloj estaba 17 cm más abajo que el otro. Lo subieron 33 cm. Ahora está 33 cm más arriba que el otro.",
      "−17 + 33 = 16. Subieron el reloj 33 cm. Si el otro no se movió, la diferencia de altura es de 16 cm. ¿Dónde están los relojes en esta línea?"
    ],
    [
      "beforeword",
      "Una palabra no se convierte en lo que nombra.",
      "Una palabra no se convierte en lo que nombra.",
      "Las dos frases coinciden letra por letra. ¿Dónde dice que quien las leyó está de acuerdo? Esto vale también para beforeword."
    ]
  ],
  "fr": [
    [
      "La description",
      "Je n’accepte pas la description que tu fais de moi.",
      "Je ne m’accepte pas.",
      "Le « m’ » devant « accepte » change tout. Je contestais ta façon de me décrire. Qui en a conclu que je ne m’acceptais pas ?"
    ],
    [
      "Sous la contrainte",
      "On m’a obligé à dire « Je suis d’accord ».",
      "Je suis d’accord.",
      "Qui m’a obligé à le dire ? La contrainte a disparu de la phrase. Les guillemets aussi. Où ai-je donné mon accord ?"
    ],
    [
      "Les deux horloges",
      "Une horloge était 17 cm plus bas que l’autre. On l’a remontée de 33 cm. Elle est maintenant 16 cm plus haut que l’autre.",
      "Une horloge était 17 cm plus bas que l’autre. On l’a remontée de 33 cm. Elle est maintenant 33 cm plus haut que l’autre.",
      "−17 + 33 = 16. On a remonté l’horloge de 33 cm. Si l’autre n’a pas bougé, l’écart est désormais de 16 cm. Où sont les deux horloges dans cette ligne ?"
    ],
    [
      "beforeword",
      "Un mot ne devient pas ce qu’il nomme.",
      "Un mot ne devient pas ce qu’il nomme.",
      "Les deux phrases sont identiques à la lettre près. Où est-il écrit que la personne qui les a lues est d’accord ? Ça vaut aussi pour beforeword."
    ]
  ],
  "pt": [
    [
      "A descrição",
      "Não aceito que me descrevam assim.",
      "Não me aceito.",
      "O “me” saiu de “me descrevam” e foi parar em “me aceito”. Cada palavra que sobrou é minha. E a conclusão, é de quem?"
    ],
    [
      "Por obrigação",
      "Me obrigaram a dizer “Eu concordo”.",
      "Eu concordo.",
      "Quem me obrigou a dizer isso? Na segunda frase, sumiram as aspas e a obrigação. De onde tiraram que eu concordei?"
    ],
    [
      "Os dois relógios",
      "Um relógio estava 17 cm abaixo do outro. Levantaram esse relógio 33 cm. Agora ele está 16 cm acima do outro.",
      "Um relógio estava 17 cm abaixo do outro. Levantaram esse relógio 33 cm. Agora ele está 33 cm acima do outro.",
      "−17 + 33 = 16. O relógio subiu 33 cm. Se o outro ficou no lugar, a diferença de altura agora é de 16 cm. Onde estão os dois relógios nessa linha?"
    ],
    [
      "beforeword",
      "Uma palavra não se torna aquilo que nomeia.",
      "Uma palavra não se torna aquilo que nomeia.",
      "As duas frases são idênticas, letra por letra. Onde está escrito que quem leu concordou? Isso também vale para o beforeword."
    ]
  ],
  "it": [
    [
      "La descrizione",
      "Non accetto che tu mi descriva così.",
      "Non mi accetto.",
      "Il «mi» è passato da «mi descriva» a «mi accetto». Le parole rimaste sono tutte mie. Di chi è la conclusione?"
    ],
    [
      "Per forza",
      "Mi hanno costretto a dire «Sono d’accordo».",
      "Sono d’accordo.",
      "Chi mi ha costretto a dirlo? Togli «Mi hanno costretto a dire» e le virgolette. Da dove salta fuori che ero d’accordo?"
    ],
    [
      "I due orologi",
      "Un orologio era 17 cm più in basso dell’altro. L’hanno alzato di 33 cm. Ora è 16 cm più in alto dell’altro.",
      "Un orologio era 17 cm più in basso dell’altro. L’hanno alzato di 33 cm. Ora è 33 cm più in alto dell’altro.",
      "−17 + 33 = 16. Hanno alzato l’orologio di 33 cm. Se l’altro è rimasto dov’era, la differenza di altezza è di 16 cm. Dove sono i due orologi in questa riga?"
    ],
    [
      "beforeword",
      "Una parola non diventa ciò che nomina.",
      "Una parola non diventa ciò che nomina.",
      "Le due frasi coincidono lettera per lettera. Dove sta scritto che chi le ha lette è d’accordo? Vale anche per beforeword."
    ]
  ],
  "zh-Hans": [
    [
      "描述",
      "我不接受对自己的这种描述。",
      "我不接受自己。",
      "删掉“对”和“的这种描述”，我不接受的就成了我自己。剩下的字都是我写的。这个结论是谁下的？"
    ],
    [
      "被迫表态",
      "他们逼我说“我同意”。",
      "我同意。",
      "谁逼我说的？删掉“他们逼我说”，再去掉引号，剩下的三个字就能算我同意了吗？"
    ],
    [
      "计算",
      "一只钟比另一只低 17 cm。把这只钟往上移了 33 cm。现在它比另一只高 16 cm。",
      "一只钟比另一只低 17 cm。把这只钟往上移了 33 cm。现在它比另一只高 33 cm。",
      "−17 + 33 = 16。33 cm 是往上移的距离。如果另一只钟没动，这只钟现在比它高 16 cm。这行字里，哪儿有那两只钟？"
    ],
    [
      "beforeword",
      "词不会变成它所指称的事物。",
      "词不会变成它所指称的事物。",
      "两行字一模一样。哪儿写着读这两行字的人同意了？换成 beforeword 自己写的话，也得问这一句。"
    ]
  ],
  "zh-Hant": [
    [
      "描述",
      "我不接受對自己的這種描述。",
      "我不接受自己。",
      "拿掉「對」和「的這種描述」，我不接受的就變成了我自己。留下來的字都是我寫的。結論是誰下的？"
    ],
    [
      "被迫表態",
      "他們逼我說「我同意」。",
      "我同意。",
      "是誰逼我說的？刪掉「他們逼我說」，再拿掉引號，剩下的三個字就算我同意了嗎？"
    ],
    [
      "計算",
      "一個時鐘比另一個低 17 cm。把這個時鐘往上移了 33 cm。現在它比另一個高 16 cm。",
      "一個時鐘比另一個低 17 cm。把這個時鐘往上移了 33 cm。現在它比另一個高 33 cm。",
      "−17 + 33 = 16。33 cm 是往上移的距離。如果另一個時鐘沒動，這個時鐘現在比它高 16 cm。這行字裡，哪裡找得到那兩個時鐘？"
    ],
    [
      "beforeword",
      "詞不會變成它所指稱的事物。",
      "詞不會變成它所指稱的事物。",
      "兩行字完全一樣。哪裡寫著讀這兩行字的人同意了？就算是 beforeword 自己寫的話，也得這樣問。"
    ]
  ],
  "ja": [
    [
      "自分のこと",
      "私は自分についてのこの説明を受け入れない。",
      "私は自分を受け入れない。",
      "「についてのこの説明」を消すと、私が受け入れないのは自分自身だと読める。残った言葉はどれも私のものだ。この結論は誰のものだろう？"
    ],
    [
      "言わされた言葉",
      "「同意します」と言わされた。",
      "同意します。",
      "誰がそう言わせたのか。かぎ括弧と「と言わされた」を消したら、残った言葉は誰の同意として読まれるだろう？"
    ],
    [
      "計算",
      "片方の時計はもう一方より17 cm低い位置にあった。その時計を33 cm上に動かした。今はもう一方より16 cm高い。",
      "片方の時計はもう一方より17 cm低い位置にあった。その時計を33 cm上に動かした。今はもう一方より33 cm高い。",
      "−17 + 33 = 16。33 cmは時計を動かした距離だ。もう一方の時計が動いていなければ、今の高さの差は16 cm。この一行のどこに時計が二つあるだろう？"
    ],
    [
      "beforeword",
      "言葉は、それが指すものにはならない。",
      "言葉は、それが指すものにはならない。",
      "二行とも一字一句同じだ。読んだ人が同意したと、どこに書いてある？　beforeword 自身の言葉も例外ではない。"
    ]
  ],
  "ko": [
    [
      "나에 대한 묘사",
      "나는 나를 이렇게 묘사한 글을 받아들이지 않는다.",
      "나는 나를 받아들이지 않는다.",
      "첫 문장에서 ‘이렇게 묘사한 글을’만 빼 보자. 내가 받아들이지 않는 게 나 자신이 된다. 남은 말은 다 내가 한 말이다. 그런데 이 결론은 누가 내렸을까?"
    ],
    [
      "강요받은 말",
      "나는 “동의합니다”라고 말하도록 강요받았다.",
      "동의합니다.",
      "누가 그렇게 말하라고 강요했을까? 강요받았다는 대목과 따옴표를 지우고 나면 남은 말을 누구의 동의로 읽게 될까?"
    ],
    [
      "계산",
      "시계 하나가 다른 시계보다 17 cm 아래에 있었다. 그 시계를 33 cm 올렸다. 이제 다른 시계보다 16 cm 위에 있다.",
      "시계 하나가 다른 시계보다 17 cm 아래에 있었다. 그 시계를 33 cm 올렸다. 이제 다른 시계보다 33 cm 위에 있다.",
      "−17 + 33 = 16. 33 cm는 시계를 올린 거리다. 다른 시계가 그대로 있었다면 지금 두 시계의 높이 차이는 16 cm다. 이 한 줄 어디에 시계 두 개가 있을까?"
    ],
    [
      "beforeword",
      "말은 그 말이 가리키는 것이 되지 않는다.",
      "말은 그 말이 가리키는 것이 되지 않는다.",
      "두 줄이 한 글자도 다르지 않다. 읽은 사람이 동의했다는 말은 어디에 있을까? beforeword가 쓴 글도 마찬가지다."
    ]
  ]
};
  const labels = {
    ru:{open:'Сравнить два текста',local:'На устройстве',title:'Что изменилось?',close:'Закрыть',privacy:'Сравнение работает без сети. При закрытии окна оба поля очистятся. Исходник останется в панели.',first:'Исходная запись',second:'Вторая версия',firstHint:'Вставьте исходный текст',secondHint:'Вставьте цитату, пересказ или ответ',demo:'Примеры',personal:'Свои тексты',back:'К своим текстам',empty:'Очистить оба поля',restore:'Из панели',same:'Записи совпадают',different:'Записи различаются',d:'Только в исходнике',i:'Только во второй версии',symbols:'Показать пробелы и переносы',idle:'Введите обе версии для сравнения.',long:'В каждом поле допускается до 12 000 единиц UTF-16. Сократите текст для сравнения. Ничего не обрезано.',broad:'Изменений много. Середина показана целиком между совпадающими началом и концом.',added:'Пояснение beforeword',caption:'Подсветка показывает различия в записи. Кто и почему изменил текст, по ней установить нельзя.',identical:'Совпадение строк само по себе не устанавливает согласия, авторства или одинакового прочтения.',key:'· пробел   ⍽ неразрывный пробел   → табуляция   ↵ перенос строки   ⟦…⟧ код символа. Если в тексте уже есть знак ·, он показан как ⟦U+00B7⟧.',line:'При правке возможна замена переносов строк.',changed:'В панели другой исходник. Открытое сравнение сохранено до закрытия.',diff:'К сравнению ↓',edit:'К полям ввода',dismiss:'Закрыть сравнение'},
    en:{open:'Compare two texts',local:'On this device',title:'What changed?',close:'Close',privacy:'Comparison works offline. Closing this window clears both fields and leaves the panel text intact.',first:'Source text',second:'Second version',firstHint:'Paste the original text',secondHint:'Paste a quotation, paraphrase or response',demo:'Examples',personal:'Your texts',back:'Back to your texts',empty:'Clear both fields',restore:'Use panel text',same:'The texts match',different:'The texts differ',d:'Only in the source',i:'Only in the second version',symbols:'Show spaces and line breaks',idle:'Enter both versions to compare them.',long:'Each field supports up to 12,000 UTF-16 units. Shorten the text to compare it. Nothing has been trimmed.',broad:'Many differences. The whole section between the matching start and end is highlighted.',added:'Note from beforeword',caption:'Highlighting shows differences in the writing. It cannot establish who made the changes or why.',identical:'Matching text alone does not establish agreement, authorship or a shared reading.',key:'· space   ⍽ nonbreaking space   → tab   ↵ line break   ⟦…⟧ character code. A literal · in the text appears as ⟦U+00B7⟧.',line:'Editing can change line endings.',changed:'The source in the panel changed. This comparison stays in place until you close it.',diff:'See changes ↓',edit:'Back to inputs',dismiss:'Close comparison'},
    "es": {
      "open": "Comparar dos textos",
      "local": "En este dispositivo",
      "title": "¿Qué ha cambiado?",
      "close": "Cerrar",
      "privacy": "La comparación funciona sin conexión. Al cerrar esta ventana, se vacían ambos campos y se conserva el texto del panel.",
      "first": "Texto original",
      "second": "Segunda versión",
      "firstHint": "Pega el texto original",
      "secondHint": "Pega una cita, una paráfrasis o una respuesta",
      "demo": "Ejemplos",
      "personal": "Tus textos",
      "back": "Volver a tus textos",
      "empty": "Vaciar ambos campos",
      "restore": "Usar texto del panel",
      "same": "Los textos coinciden",
      "different": "Los textos son diferentes",
      "d": "Solo en el original",
      "i": "Solo en la segunda versión",
      "symbols": "Mostrar espacios y saltos de línea",
      "idle": "Introduce ambas versiones para compararlas.",
      "long": "Cada campo admite hasta 12 000 unidades de código UTF-16. Acorta el texto para compararlo. No se ha recortado nada.",
      "broad": "Hay muchas diferencias. Se resalta todo el fragmento entre el inicio y el final coincidentes.",
      "added": "Nota de beforeword",
      "caption": "El resaltado muestra las diferencias entre los textos. No permite determinar quién hizo los cambios ni por qué.",
      "identical": "Que los textos coincidan no basta para establecer si hay acuerdo, quién los escribió o si se interpretan del mismo modo.",
      "key": "· espacio   ⍽ espacio de no separación   → tabulación   ↵ salto de línea   ⟦…⟧ código de carácter. Si el texto contiene el signo ·, se muestra como ⟦U+00B7⟧.",
      "line": "La edición puede cambiar los finales de línea.",
      "changed": "El texto original del panel ha cambiado. Esta comparación se conserva hasta que la cierres.",
      "diff": "Ver cambios ↓",
      "edit": "Volver a los campos",
      "dismiss": "Cerrar comparación"
    },
    "fr": {
      "open": "Comparer deux textes",
      "local": "Sur cet appareil",
      "title": "Qu’est-ce qui a changé ?",
      "close": "Fermer",
      "privacy": "La comparaison fonctionne hors ligne. Fermer cette fenêtre vide les deux champs et laisse le texte du panneau intact.",
      "first": "Texte source",
      "second": "Deuxième version",
      "firstHint": "Collez le texte original",
      "secondHint": "Collez une citation, une reformulation ou une réponse",
      "demo": "Exemples",
      "personal": "Vos textes",
      "back": "Revenir à vos textes",
      "empty": "Vider les deux champs",
      "restore": "Utiliser le texte du panneau",
      "same": "Les textes sont identiques",
      "different": "Les textes diffèrent",
      "d": "Uniquement dans la source",
      "i": "Uniquement dans la deuxième version",
      "symbols": "Afficher les espaces et les sauts de ligne",
      "idle": "Saisissez les deux versions pour les comparer.",
      "long": "Chaque champ accepte jusqu’à 12 000 unités de code UTF-16. Raccourcissez le texte pour le comparer. Rien n’a été tronqué.",
      "broad": "Les différences sont nombreuses. Tout le passage entre le début et la fin communs est surligné.",
      "added": "Note de beforeword",
      "caption": "Le surlignage indique les différences entre les écrits. Il ne permet pas de savoir qui a fait les modifications ni pourquoi.",
      "identical": "Des textes identiques ne suffisent pas à établir un accord, à en identifier l’auteur ou à conclure que la lecture en est la même.",
      "key": "· espace   ⍽ espace insécable   → tabulation   ↵ saut de ligne   ⟦…⟧ code du caractère. Si le signe · figure dans le texte, il s’affiche sous la forme ⟦U+00B7⟧.",
      "line": "La modification du texte peut changer les fins de ligne.",
      "changed": "Le texte source du panneau a changé. Cette comparaison reste inchangée jusqu’à sa fermeture.",
      "diff": "Voir les différences ↓",
      "edit": "Revenir aux champs",
      "dismiss": "Fermer la comparaison"
    },
    "de": {
      "open": "Zwei Texte vergleichen",
      "local": "Auf diesem Gerät",
      "title": "Was hat sich geändert?",
      "close": "Schließen",
      "privacy": "Der Vergleich funktioniert offline. Beim Schließen dieses Fensters werden beide Felder geleert. Der Text im Panel bleibt erhalten.",
      "first": "Ausgangstext",
      "second": "Zweite Fassung",
      "firstHint": "Originaltext einfügen",
      "secondHint": "Zitat, Umschreibung oder Antwort einfügen",
      "demo": "Beispiele",
      "personal": "Deine Texte",
      "back": "Zurück zu deinen Texten",
      "empty": "Beide Felder leeren",
      "restore": "Text aus dem Panel übernehmen",
      "same": "Die Texte stimmen überein",
      "different": "Die Texte unterscheiden sich",
      "d": "Nur im Ausgangstext",
      "i": "Nur in der zweiten Fassung",
      "symbols": "Leerzeichen und Zeilenumbrüche anzeigen",
      "idle": "Gib beide Fassungen ein, um sie zu vergleichen.",
      "long": "Pro Feld sind bis zu 12.000 UTF-16-Codeeinheiten möglich. Kürze den Text für den Vergleich. Es wurde nichts abgeschnitten.",
      "broad": "Es gibt viele Unterschiede. Der gesamte Abschnitt zwischen dem übereinstimmenden Anfang und Ende ist markiert.",
      "added": "Hinweis von beforeword",
      "caption": "Die Markierung zeigt Unterschiede im Wortlaut. Wer den Text geändert hat und warum, lässt sich daraus nicht ableiten.",
      "identical": "Gleicher Wortlaut allein belegt weder Zustimmung noch Urheberschaft oder eine gemeinsame Lesart.",
      "key": "· Leerzeichen   ⍽ geschütztes Leerzeichen   → Tabulator   ↵ Zeilenumbruch   ⟦…⟧ Zeichencode. Ein · im Text wird als ⟦U+00B7⟧ angezeigt.",
      "line": "Beim Bearbeiten können sich die Zeilenenden ändern.",
      "changed": "Der Ausgangstext im Panel hat sich geändert. Dieser Vergleich bleibt unverändert, bis du ihn schließt.",
      "diff": "Änderungen ansehen ↓",
      "edit": "Zurück zur Eingabe",
      "dismiss": "Vergleich schließen"
    },
    "it": {
      "open": "Confronta due testi",
      "local": "Su questo dispositivo",
      "title": "Che cosa è cambiato?",
      "close": "Chiudi",
      "privacy": "Il confronto funziona offline. Quando chiudi questa finestra, entrambi i campi si svuotano e il testo nel pannello rimane intatto.",
      "first": "Testo originale",
      "second": "Seconda versione",
      "firstHint": "Incolla il testo originale",
      "secondHint": "Incolla una citazione, una parafrasi o una risposta",
      "demo": "Esempi",
      "personal": "I tuoi testi",
      "back": "Torna ai tuoi testi",
      "empty": "Svuota entrambi i campi",
      "restore": "Usa il testo del pannello",
      "same": "I testi coincidono",
      "different": "I testi sono diversi",
      "d": "Solo nell’originale",
      "i": "Solo nella seconda versione",
      "symbols": "Mostra spazi e interruzioni di riga",
      "idle": "Inserisci entrambe le versioni per confrontarle.",
      "long": "Ogni campo accetta fino a 12.000 unità di codice UTF-16. Accorcia il testo per confrontarlo. Il testo non è stato troncato.",
      "broad": "Ci sono molte differenze. È evidenziato tutto il brano tra l’inizio e la fine comuni ai due testi.",
      "added": "Nota di beforeword",
      "caption": "L’evidenziazione mostra le differenze tra i testi. Non permette di stabilire chi abbia apportato le modifiche né perché.",
      "identical": "La sola coincidenza dei testi non basta a stabilire il consenso, la paternità del testo o una lettura condivisa.",
      "key": "· spazio   ⍽ spazio unificatore   → tabulazione   ↵ interruzione di riga   ⟦…⟧ codice del carattere. Se il testo contiene il segno ·, viene mostrato come ⟦U+00B7⟧.",
      "line": "La modifica del testo può cambiare i caratteri di fine riga.",
      "changed": "Il testo originale nel pannello è cambiato. Questo confronto resta invariato finché non lo chiudi.",
      "diff": "Vedi modifiche ↓",
      "edit": "Torna ai campi",
      "dismiss": "Chiudi confronto"
    },
    "pt": {
      "open": "Comparar dois textos",
      "local": "Neste dispositivo",
      "title": "O que mudou?",
      "close": "Fechar",
      "privacy": "A comparação funciona sem internet. Ao fechar esta janela, os dois campos são esvaziados e o texto do painel é mantido.",
      "first": "Texto original",
      "second": "Segunda versão",
      "firstHint": "Cole o texto original",
      "secondHint": "Cole uma citação, uma paráfrase ou uma resposta",
      "demo": "Exemplos",
      "personal": "Seus textos",
      "back": "Voltar aos seus textos",
      "empty": "Limpar os dois campos",
      "restore": "Usar o texto do painel",
      "same": "Os textos são idênticos",
      "different": "Os textos são diferentes",
      "d": "Só no original",
      "i": "Só na segunda versão",
      "symbols": "Mostrar espaços e quebras de linha",
      "idle": "Insira as duas versões para compará-las.",
      "long": "Cada campo aceita até 12.000 unidades de código UTF-16. Encurte o texto para compará-lo. Nada foi cortado.",
      "broad": "Há muitas diferenças. Todo o trecho entre o início e o fim comuns aos dois textos está destacado.",
      "added": "Nota do beforeword",
      "caption": "O destaque mostra as diferenças entre os textos. Ele não permite determinar quem fez as alterações nem por quê.",
      "identical": "A coincidência dos textos, por si só, não comprova concordância, autoria nem uma interpretação em comum.",
      "key": "· espaço   ⍽ espaço inseparável   → tabulação   ↵ quebra de linha   ⟦…⟧ código do caractere. Se o texto contiver o sinal ·, ele aparecerá como ⟦U+00B7⟧.",
      "line": "A edição pode alterar os caracteres de fim de linha.",
      "changed": "O texto original no painel mudou. Esta comparação permanece igual até você fechá-la.",
      "diff": "Ver alterações ↓",
      "edit": "Voltar aos campos",
      "dismiss": "Fechar comparação"
    },
    "uk": {
      "open": "Порівняти два тексти",
      "local": "На цьому пристрої",
      "title": "Що змінилося?",
      "close": "Закрити",
      "privacy": "Порівняння працює без інтернету. Коли ви закриєте вікно, обидва поля очистяться. Текст на панелі залишиться без змін.",
      "first": "Вихідний текст",
      "second": "Друга версія",
      "firstHint": "Вставте вихідний текст",
      "secondHint": "Вставте цитату, переказ або відповідь",
      "demo": "Приклади",
      "personal": "Ваші тексти",
      "back": "До своїх текстів",
      "empty": "Очистити обидва поля",
      "restore": "Взяти текст із панелі",
      "same": "Тексти збігаються",
      "different": "Тексти відрізняються",
      "d": "Лише у вихідному тексті",
      "i": "Лише у другій версії",
      "symbols": "Показати пробіли й переноси рядків",
      "idle": "Введіть обидві версії для порівняння.",
      "long": "У кожному полі може бути до 12 000 кодових одиниць UTF-16. Скоротіть текст для порівняння. Нічого не обрізано.",
      "broad": "Відмінностей багато. Виділено весь фрагмент між початком і кінцем, які збігаються в обох текстах.",
      "added": "Примітка від beforeword",
      "caption": "Виділення показує відмінності в написаному. За ним не можна встановити, хто вніс зміни й чому.",
      "identical": "Сам збіг текстів не свідчить про згоду, авторство чи однакове прочитання.",
      "key": "· пробіл   ⍽ нерозривний пробіл   → табуляція   ↵ перенос рядка   ⟦…⟧ код символу. Якщо в тексті є символ ·, він відображається як ⟦U+00B7⟧.",
      "line": "Редагування може змінити символи кінця рядка.",
      "changed": "Вихідний текст на панелі змінився. Це порівняння залишиться без змін, доки ви його не закриєте.",
      "diff": "Переглянути зміни ↓",
      "edit": "До полів введення",
      "dismiss": "Закрити порівняння"
    },
    "pl": {
      "open": "Porównaj dwa teksty",
      "local": "Na tym urządzeniu",
      "title": "Co się zmieniło?",
      "close": "Zamknij",
      "privacy": "Porównywanie działa bez internetu. Zamknięcie tego okna wyczyści oba pola. Tekst w panelu pozostanie bez zmian.",
      "first": "Tekst źródłowy",
      "second": "Druga wersja",
      "firstHint": "Wklej tekst źródłowy",
      "secondHint": "Wklej cytat, parafrazę lub odpowiedź",
      "demo": "Przykłady",
      "personal": "Twoje teksty",
      "back": "Wróć do swoich tekstów",
      "empty": "Wyczyść oba pola",
      "restore": "Użyj tekstu z panelu",
      "same": "Teksty są identyczne",
      "different": "Teksty się różnią",
      "d": "Tylko w tekście źródłowym",
      "i": "Tylko w drugiej wersji",
      "symbols": "Pokaż spacje i znaki końca wiersza",
      "idle": "Wprowadź obie wersje, aby je porównać.",
      "long": "Każde pole mieści do 12 000 jednostek kodowych UTF-16. Skróć tekst, aby go porównać. Niczego nie obcięto.",
      "broad": "Różnic jest wiele. Wyróżniono cały fragment między wspólnym początkiem a wspólnym końcem obu tekstów.",
      "added": "Uwaga od beforeword",
      "caption": "Wyróżnienia pokazują różnice w zapisie. Nie pozwalają ustalić, kto wprowadził zmiany ani dlaczego.",
      "identical": "Sama zgodność tekstów nie świadczy o wyrażeniu zgody, autorstwie ani jednakowym odczytaniu tekstu.",
      "key": "· spacja   ⍽ spacja nierozdzielająca   → tabulator   ↵ koniec wiersza   ⟦…⟧ kod znaku. Znak · występujący w tekście jest wyświetlany jako ⟦U+00B7⟧.",
      "line": "Edycja może zmienić znaki końca wiersza.",
      "changed": "Tekst źródłowy w panelu się zmienił. To porównanie pozostanie bez zmian do chwili zamknięcia.",
      "diff": "Zobacz zmiany ↓",
      "edit": "Wróć do pól tekstowych",
      "dismiss": "Zamknij porównanie"
    },
    "tr": {
      "open": "İki metni karşılaştır",
      "local": "Bu cihazda",
      "title": "Ne değişti?",
      "close": "Kapat",
      "privacy": "Karşılaştırma çevrimdışı çalışır. Bu pencereyi kapattığınızda iki alan da temizlenir. Paneldeki metin olduğu gibi kalır.",
      "first": "Kaynak metin",
      "second": "İkinci sürüm",
      "firstHint": "Kaynak metni yapıştırın",
      "secondHint": "Bir alıntı, yeniden ifade edilmiş bir metin veya yanıt yapıştırın",
      "demo": "Örnekler",
      "personal": "Metinleriniz",
      "back": "Metinlerinize dön",
      "empty": "İki alanı da temizle",
      "restore": "Paneldeki metni kullan",
      "same": "Metinler aynı",
      "different": "Metinler farklı",
      "d": "Yalnızca kaynak metinde",
      "i": "Yalnızca ikinci sürümde",
      "symbols": "Boşlukları ve satır sonlarını göster",
      "idle": "Karşılaştırmak için iki sürümü de girin.",
      "long": "Her alan en fazla 12.000 UTF-16 kod birimi alır. Karşılaştırmak için metni kısaltın. Metinden hiçbir şey kesilmedi.",
      "broad": "Çok sayıda fark var. İki metnin ortak başlangıcıyla sonu arasındaki bölümün tamamı vurgulandı.",
      "added": "beforeword notu",
      "caption": "Vurgular yazıdaki farkları gösterir. Değişiklikleri kimin neden yaptığı bu vurgulardan anlaşılamaz.",
      "identical": "Metinlerin aynı olması tek başına onay verildiğini, metni kimin yazdığını veya metnin aynı şekilde yorumlandığını göstermez.",
      "key": "· boşluk   ⍽ bölünemez boşluk   → sekme   ↵ satır sonu   ⟦…⟧ karakter kodu. Metinde geçen · işareti ⟦U+00B7⟧ olarak gösterilir.",
      "line": "Düzenleme sırasında satır sonları değişebilir.",
      "changed": "Paneldeki kaynak metin değişti. Bu karşılaştırma siz kapatana kadar aynı kalır.",
      "diff": "Değişiklikleri gör ↓",
      "edit": "Metin alanlarına dön",
      "dismiss": "Karşılaştırmayı kapat"
    },
    "th": {
      "open": "เปรียบเทียบสองข้อความ",
      "local": "บนอุปกรณ์นี้",
      "title": "มีอะไรเปลี่ยนไปบ้าง",
      "close": "ปิด",
      "privacy": "เปรียบเทียบได้โดยไม่ต้องใช้อินเทอร์เน็ต เมื่อปิดหน้าต่างนี้ ข้อความในทั้งสองช่องจะถูกล้าง แต่ข้อความในแผงจะคงเดิม",
      "first": "ข้อความต้นฉบับ",
      "second": "ฉบับที่สอง",
      "firstHint": "วางข้อความต้นฉบับ",
      "secondHint": "วางข้อความอ้างอิง ข้อความที่เรียบเรียงใหม่ หรือคำตอบ",
      "demo": "ตัวอย่าง",
      "personal": "ข้อความของคุณ",
      "back": "กลับไปที่ข้อความของคุณ",
      "empty": "ล้างทั้งสองช่อง",
      "restore": "ใช้ข้อความจากแผง",
      "same": "ทั้งสองข้อความตรงกัน",
      "different": "ทั้งสองข้อความต่างกัน",
      "d": "เฉพาะในต้นฉบับ",
      "i": "เฉพาะในฉบับที่สอง",
      "symbols": "แสดงช่องว่างและจุดขึ้นบรรทัดใหม่",
      "idle": "ใส่ข้อความทั้งสองฉบับเพื่อเปรียบเทียบ",
      "long": "แต่ละช่องใส่ได้สูงสุด 12,000 หน่วยรหัส UTF-16 โปรดย่อข้อความเพื่อเปรียบเทียบ ยังไม่มีการตัดข้อความออก",
      "broad": "มีจุดต่างหลายจุด จึงเน้นข้อความทั้งหมดระหว่างส่วนต้นและส่วนท้ายที่ตรงกัน",
      "added": "คำอธิบายจาก beforeword",
      "caption": "ส่วนที่เน้นแสดงจุดต่างในข้อความ แต่บอกไม่ได้ว่าใครแก้ไขหรือเพราะเหตุใด",
      "identical": "ข้อความที่ตรงกันเพียงอย่างเดียวไม่ยืนยันว่ามีการเห็นด้วย ใครเป็นผู้เขียน หรืออ่านแล้วตีความตรงกัน",
      "key": "· ช่องว่าง   ⍽ ช่องว่างแบบไม่ตัดบรรทัด   → แท็บ   ↵ ขึ้นบรรทัดใหม่   ⟦…⟧ รหัสอักขระ หากในข้อความมีเครื่องหมาย · จะแสดงเป็น ⟦U+00B7⟧",
      "line": "การแก้ไขอาจเปลี่ยนรหัสขึ้นบรรทัดใหม่",
      "changed": "ต้นฉบับในแผงเปลี่ยนไปแล้ว การเปรียบเทียบนี้จะคงเดิมจนกว่าจะปิด",
      "diff": "ดูจุดที่เปลี่ยนไป ↓",
      "edit": "กลับไปที่ช่องข้อความ",
      "dismiss": "ปิดการเปรียบเทียบ"
    },
    "ar": {
      "open": "مقارنة نصّين",
      "local": "على هذا الجهاز",
      "title": "ما الذي تغيّر؟",
      "close": "إغلاق",
      "privacy": "تعمل المقارنة دون اتصال بالإنترنت. عند إغلاق هذه النافذة يُمسح محتوى الحقلين ويبقى النص في اللوحة كما هو.",
      "first": "النص الأصلي",
      "second": "النسخة الثانية",
      "firstHint": "الصق النص الأصلي",
      "secondHint": "الصق اقتباسًا أو إعادة صياغة أو ردًا",
      "demo": "أمثلة",
      "personal": "نصوصك",
      "back": "العودة إلى نصوصك",
      "empty": "مسح الحقلين",
      "restore": "استخدام نص اللوحة",
      "same": "النصّان متطابقان.",
      "different": "النصّان مختلفان.",
      "d": "في الأصل فقط",
      "i": "في النسخة الثانية فقط",
      "symbols": "إظهار المسافات وفواصل الأسطر",
      "idle": "أدخل النسختين للمقارنة بينهما.",
      "long": "الحد الأقصى لكل حقل هو \u206612,000\u2069 وحدة ترميز \u2066UTF-16\u2069. اختصر النص لإجراء المقارنة. لم يُحذف أي جزء منه.",
      "broad": "الاختلافات كثيرة. تم تمييز كامل المقطع بين البداية والنهاية المتطابقتين.",
      "added": "ملاحظة من beforeword",
      "caption": "يُظهر التمييز مواضع الاختلاف في النص. ولا يمكن الاستدلال منه على هوية من غيّر النص أو سبب التغيير.",
      "identical": "تطابق النصّين وحده لا يثبت الموافقة، ولا يحدّد من كتب النص، ولا يثبت أن القرّاء فهموه بالطريقة نفسها.",
      "key": "\u2066·\u2069 مسافة   \u2066⍽\u2069 مسافة غير قابلة للفصل   \u2066→\u2069 جدولة   \u2066↵\u2069 فاصل سطر   \u2066⟦…⟧\u2069 رمز المحرف. إذا وردت العلامة \u2066·\u2069 في النص فستظهر بالشكل \u2066⟦U+00B7⟧\u2069.",
      "line": "قد يغيّر التحرير رموز نهاية الأسطر.",
      "changed": "تغيّر النص الأصلي في اللوحة. ستبقى هذه المقارنة كما هي حتى تُغلقها.",
      "diff": "عرض التغييرات ↓",
      "edit": "العودة إلى حقلي الإدخال",
      "dismiss": "إغلاق المقارنة"
    },
    "he": {
      "open": "השוואה בין שני טקסטים",
      "local": "במכשיר הזה",
      "title": "מה השתנה?",
      "close": "סגירה",
      "privacy": "ההשוואה פועלת גם ללא חיבור לאינטרנט. סגירת החלון מנקה את שני השדות ומשאירה את הטקסט בחלונית ללא שינוי.",
      "first": "טקסט המקור",
      "second": "גרסה שנייה",
      "firstHint": "כאן מדביקים את טקסט המקור",
      "secondHint": "כאן מדביקים ציטוט, ניסוח אחר או תשובה",
      "demo": "דוגמאות",
      "personal": "הטקסטים שלך",
      "back": "חזרה לטקסטים שלך",
      "empty": "ניקוי שני השדות",
      "restore": "שימוש בטקסט מהחלונית",
      "same": "הטקסטים זהים.",
      "different": "יש הבדלים בין הטקסטים.",
      "d": "רק במקור",
      "i": "רק בגרסה השנייה",
      "symbols": "הצגת רווחים ומעברי שורה",
      "idle": "להשוואה יש להזין את שתי הגרסאות.",
      "long": "כל שדה מכיל עד \u206612,000\u2069 יחידות קוד \u2066UTF-16\u2069. כדי להשוות יש לקצר את הטקסט. לא נמחק ממנו דבר.",
      "broad": "יש הבדלים רבים. כל הקטע שבין ההתחלה והסוף המשותפים לשתי הגרסאות מודגש.",
      "added": "הערה מאת beforeword",
      "caption": "ההדגשה מציגה הבדלים בכתוב. אי אפשר לקבוע לפיה מי ערך את השינויים או מדוע.",
      "identical": "זהות בין הטקסטים לבדה לא מוכיחה הסכמה, לא קובעת מי כתב את הטקסט ולא מעידה שהקוראים פירשו אותו באותו אופן.",
      "key": "\u2066·\u2069 רווח   \u2066⍽\u2069 רווח קשיח   \u2066→\u2069 טאב   \u2066↵\u2069 מעבר שורה   \u2066⟦…⟧\u2069 קוד תו. הסימן \u2066·\u2069 בטקסט עצמו מוצג בתור \u2066⟦U+00B7⟧\u2069.",
      "line": "עריכה עשויה לשנות את תווי סוף השורה.",
      "changed": "טקסט המקור בחלונית השתנה. ההשוואה הזו תישאר כפי שהיא עד לסגירתה.",
      "diff": "הצגת השינויים ↓",
      "edit": "חזרה לשדות הקלט",
      "dismiss": "סגירת ההשוואה"
    },
    "zh-Hans": {
      "open": "对比两段文本",
      "local": "在本机上",
      "title": "哪些地方变了？",
      "close": "关闭",
      "privacy": "对比可离线进行。关闭此窗口会清空两个输入框，面板中的文本保持不变。",
      "first": "原文",
      "second": "第二版",
      "firstHint": "粘贴原文",
      "secondHint": "粘贴引文、转述或回复",
      "demo": "示例",
      "personal": "自己的文本",
      "back": "返回自己的文本",
      "empty": "清空两个输入框",
      "restore": "使用面板文本",
      "same": "两段文本完全一致。",
      "different": "两段文本有差异。",
      "d": "仅见于原文",
      "i": "仅见于第二版",
      "symbols": "显示空格和换行符",
      "idle": "输入两个版本的文本进行对比。",
      "long": "每个输入框最多可输入 12,000 个 UTF-16 码元。请缩短文本再对比。文本未被截断。",
      "broad": "差异较多，已突出显示相同开头和结尾之间的整个部分。",
      "added": "beforeword 的说明",
      "caption": "高亮标出文字上的差异。仅凭这些标记无法确定谁改了文字，也无法确定原因。",
      "identical": "仅凭文字一致，无法确定是否同意、作者是谁，或读者的解读是否相同。",
      "key": "· 空格   ⍽ 不换行空格   → 制表符   ↵ 换行符   ⟦…⟧ 字符编码。文本中原有的 · 会显示为 ⟦U+00B7⟧。",
      "line": "编辑可能会改变行尾符。",
      "changed": "面板中的原文已更改。关闭前，本次对比将保持不变。",
      "diff": "查看改动 ↓",
      "edit": "返回输入框",
      "dismiss": "关闭对比"
    },
    "zh-Hant": {
      "open": "比較兩段文字",
      "local": "在此裝置上",
      "title": "哪些地方改了？",
      "close": "關閉",
      "privacy": "可離線比較。關閉這個視窗會清空兩個輸入欄位，面板中的文字維持不變。",
      "first": "原文",
      "second": "第二版",
      "firstHint": "貼上原文",
      "secondHint": "貼上引文、轉述或回覆",
      "demo": "範例",
      "personal": "自己的文字",
      "back": "返回自己的文字",
      "empty": "清空兩個欄位",
      "restore": "使用面板文字",
      "same": "兩段文字完全相同。",
      "different": "兩段文字有差異。",
      "d": "僅見於原文",
      "i": "僅見於第二版",
      "symbols": "顯示空格與換行符號",
      "idle": "輸入兩個版本的文字以進行比較。",
      "long": "每個欄位最多可輸入 12,000 個 UTF-16 碼元。請縮短文字後再比較。文字未遭截斷。",
      "broad": "差異較多，已標示相同開頭和結尾之間的整段文字。",
      "added": "beforeword 的說明",
      "caption": "標示處顯示文字上的差異。僅憑這些標記無法判定是誰改了文字，也無法判定原因。",
      "identical": "僅憑文字相同，無法判定是否同意、作者是誰，或讀者的解讀是否相同。",
      "key": "· 空格   ⍽ 不換行空格   → 定位字元   ↵ 換行符號   ⟦…⟧ 字元代碼。文字中原有的 · 會顯示為 ⟦U+00B7⟧。",
      "line": "編輯可能會改變行尾字元。",
      "changed": "面板中的原文已變更。關閉前，這次比較會維持原狀。",
      "diff": "查看變更 ↓",
      "edit": "返回輸入欄位",
      "dismiss": "關閉比較"
    },
    "ja": {
      "open": "2つのテキストを比較",
      "local": "この端末上で実行",
      "title": "どこが変わった？",
      "close": "閉じる",
      "privacy": "オフラインで比較できます。このウィンドウを閉じると両方の入力欄が空になります。パネルのテキストはそのまま残ります。",
      "first": "原文",
      "second": "2つ目のテキスト",
      "firstHint": "原文を貼り付ける",
      "secondHint": "引用文、言い換えた文、回答などを貼り付ける",
      "demo": "例",
      "personal": "自分のテキスト",
      "back": "自分のテキストに戻る",
      "empty": "両方の欄をクリア",
      "restore": "パネルのテキストを使う",
      "same": "2つのテキストは一致しています。",
      "different": "2つのテキストに違いがあります。",
      "d": "原文のみ",
      "i": "2つ目のテキストのみ",
      "symbols": "空白と改行を表示",
      "idle": "比較するテキストを両方の欄に入力してください。",
      "long": "各欄の上限は UTF-16 で 12,000 コード単位です。比較するにはテキストを短くしてください。入力内容は切り詰めていません。",
      "broad": "違いが多いため、冒頭と末尾の一致する部分に挟まれた範囲全体を強調表示しています。",
      "added": "beforeword の補足",
      "caption": "強調表示は書かれた内容の違いを示します。誰がなぜ変更したかは、この表示からは判断できません。",
      "identical": "文面が一致するだけでは、同意の有無も、誰が書いたかも、同じように読まれたかも判断できません。",
      "key": "· 空白   ⍽ 改行しない空白   → タブ   ↵ 改行   ⟦…⟧ 文字コード。テキスト中の記号 · は ⟦U+00B7⟧ と表示されます。",
      "line": "編集すると改行コードが変わることがあります。",
      "changed": "パネルの原文が変わりました。この比較は閉じるまでそのまま残ります。",
      "diff": "変更点を見る ↓",
      "edit": "入力欄に戻る",
      "dismiss": "比較を閉じる"
    },
    "ko": {
      "open": "텍스트 두 개 비교",
      "local": "이 기기에서 실행",
      "title": "무엇이 달라졌나요?",
      "close": "닫기",
      "privacy": "오프라인으로 비교할 수 있습니다. 이 창을 닫으면 두 입력란이 모두 비워지고 패널의 텍스트는 그대로 남습니다.",
      "first": "원문",
      "second": "두 번째 텍스트",
      "firstHint": "원문을 붙여넣으세요",
      "secondHint": "인용문, 바꿔 쓴 글 또는 답변을 붙여넣으세요",
      "demo": "예시",
      "personal": "내 텍스트",
      "back": "내 텍스트로 돌아가기",
      "empty": "두 입력란 비우기",
      "restore": "패널 텍스트 사용",
      "same": "두 텍스트가 일치합니다.",
      "different": "두 텍스트에 차이가 있습니다.",
      "d": "원문에만 있음",
      "i": "두 번째 텍스트에만 있음",
      "symbols": "공백 및 줄바꿈 표시",
      "idle": "비교할 텍스트를 두 입력란에 모두 입력하세요.",
      "long": "입력란마다 UTF-16 코드 단위로 최대 12,000개까지 입력할 수 있습니다. 비교하려면 텍스트를 줄여 주세요. 입력한 내용은 잘리지 않았습니다.",
      "broad": "차이가 많아 처음과 끝의 일치하는 부분 사이를 모두 강조했습니다.",
      "added": "beforeword의 설명",
      "caption": "강조 표시는 글의 차이를 보여 줍니다. 이 표시만으로는 누가 왜 수정했는지 알 수 없습니다.",
      "identical": "글이 일치한다는 사실만으로는 동의 여부나 글쓴이가 누구인지, 같은 뜻으로 읽었는지 판단할 수 없습니다.",
      "key": "· 공백   ⍽ 줄 바꿈 없는 공백   → 탭   ↵ 줄바꿈   ⟦…⟧ 문자 코드. 텍스트에 포함된 · 기호는 ⟦U+00B7⟧로 표시합니다.",
      "line": "편집하면 줄바꿈 문자가 바뀔 수 있습니다.",
      "changed": "패널의 원문이 바뀌었습니다. 이 비교는 닫을 때까지 그대로 유지됩니다.",
      "diff": "변경 사항 보기 ↓",
      "edit": "입력란으로 돌아가기",
      "dismiss": "비교 닫기"
    },
    "hi": {
      "open": "दो पाठों की तुलना करें",
      "local": "इसी डिवाइस पर",
      "title": "क्या बदला?",
      "close": "बंद करें",
      "privacy": "तुलना ऑफ़लाइन होती है। यह विंडो बंद करने पर दोनों खाने खाली हो जाएँगे। पैनल का पाठ जस का तस रहेगा।",
      "first": "मूल पाठ",
      "second": "दूसरा संस्करण",
      "firstHint": "मूल पाठ चिपकाएँ",
      "secondHint": "उद्धरण, अपने शब्दों में लिखा पाठ या जवाब चिपकाएँ",
      "demo": "उदाहरण",
      "personal": "आपके पाठ",
      "back": "अपने पाठों पर वापस जाएँ",
      "empty": "दोनों खाने खाली करें",
      "restore": "पैनल का पाठ इस्तेमाल करें",
      "same": "दोनों पाठ एक जैसे हैं।",
      "different": "दोनों पाठों में अंतर है।",
      "d": "केवल मूल पाठ में",
      "i": "केवल दूसरे संस्करण में",
      "symbols": "स्पेस और पंक्ति विराम दिखाएँ",
      "idle": "तुलना के लिए दोनों संस्करण दर्ज करें।",
      "long": "हर खाने में अधिकतम 12,000 UTF-16 कोड इकाइयाँ आ सकती हैं। तुलना के लिए पाठ छोटा करें। पाठ का कोई हिस्सा नहीं काटा गया है।",
      "broad": "कई अंतर हैं। शुरुआत और अंत के एक जैसे हिस्सों के बीच का पूरा पाठ हाइलाइट किया गया है।",
      "added": "beforeword की टिप्पणी",
      "caption": "हाइलाइट किए गए हिस्से लिखे हुए पाठ में अंतर दिखाते हैं। इनसे तय नहीं होता कि बदलाव किसने किए या क्यों।",
      "identical": "केवल पाठ के मेल से तय नहीं होता कि सहमति थी या नहीं, किसने लिखा या पढ़ने वालों ने एक ही अर्थ निकाला या नहीं।",
      "key": "· स्पेस   ⍽ पंक्ति न तोड़ने वाला स्पेस   → टैब   ↵ पंक्ति विराम   ⟦…⟧ वर्ण का कोड। पाठ में मौजूद · चिह्न ⟦U+00B7⟧ के रूप में दिखता है।",
      "line": "संपादन से पंक्ति के अंत के चिह्न बदल सकते हैं।",
      "changed": "पैनल का मूल पाठ बदल गया है। यह तुलना बंद करने तक वैसी ही रहेगी।",
      "diff": "बदलाव देखें ↓",
      "edit": "इनपुट खानों पर वापस जाएँ",
      "dismiss": "तुलना बंद करें"
    }
  };
  function showSpaces(s) {
    // Encode literal marker glyphs and delimiters in the same pass.
    // Generated labels must never be reinterpreted as source characters.
    return s.replace(/\r\n|[\p{Z}\p{Cf}\p{Cc}·→⍽↵⟦⟧]/gu, c=>({
      ' ':'·','\t':'→','\u00a0':'⍽','\r':'⟦CR⟧\n','\n':'↵\n','\r\n':'⟦CRLF⟧\n'
    }[c] || '⟦U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')+'⟧'));
  }
  function mount({button,dialog,source,locale,trackEdits}) {
    const get=id=>dialog.querySelector('#bw-'+id);
    const fields=[get('a'),get('b')];
    let lang, demoLang, initial, current, demo, timer, composing=false, lastResult, lastField;
    const histories=fields.map(field=>trackEdits?.(field));
    function uiLanguage(){
      const tag=locale();
      return typeof tag==='string' && Object.prototype.hasOwnProperty.call(labels,tag) ? tag : 'en';
    }
    const text = key=>labels[lang][key];
    const set = (id,v)=>{get(id).textContent=v;};
    function showExamples(show){
      get('examples-toggle').setAttribute('aria-expanded',String(show));
      get('examples').hidden=!show;
    }
    function editorActions(){
      get('empty').hidden=get('empty').disabled=!current[0]&&!current[1];
      const panel=source();
      get('restore').hidden=!panel || panel===current[0];
    }
    function clearResult() {
      clearTimeout(timer);
      get('jump').hidden=get('jump').disabled=true;
      lastResult=null;
      get('result').hidden=true;
      get('before').replaceChildren();get('after').replaceChildren();
      set('note','');set('status','');
    }
    function paint(){
      if(!lastResult)return;
      const marks=get('symbols').checked;
      get('key').hidden=!marks;
      for(const [id,skip] of [['before','ins'],['after','del']]){
        const fragment=document.createDocumentFragment();
        for(const {type,text:s} of lastResult.runs){
          if(type===skip)continue;
          const el=document.createElement(type==='same'?'span':type);
          el.textContent=marks?showSpaces(s):s;
          fragment.append(el);
        }
        get(id).replaceChildren(fragment);
      }
    }
    function update(){
      clearResult();
      const [a,b]=demo===null?current:examples[demoLang][demo].slice(1,3);
      editorActions();
      if(a.length>LIMIT||b.length>LIMIT){set('status',text('long'));return;}
      if(!a||!b)return;
      lastResult=compare(a,b);
      get('jump').hidden=get('jump').disabled=false;
      get('broad').hidden=!lastResult.broad;
      get('legend').hidden=a===b;
      get('result').hidden=false;
      get('authored').hidden=demo===null;
      set('status',text(a===b?'same':'different'));
      set('note',demo!==null?examples[demoLang][demo][3]:text(a===b?'identical':'caption'));
      paint();
    }
    function mode(id) {
      demo=id;
      // A reader's text can be in any language, independently of the controls.
      for(const side of [get('before'),get('after')])side.setAttribute('lang',id===null?'':demoLang);
      get('note').setAttribute('lang',id===null?lang:demoLang);
      get('editor').hidden=id!==null;
      get('edit').hidden=id!==null;
      get('local').hidden=id!==null;
      get('line').hidden=id!==null;
      get('own').hidden=id===null;
      for(const [i,b] of [...get('examples').children].entries())b.setAttribute('aria-pressed',String(i===id));
      update();
    }
    function localize(tag=uiLanguage()) {
      lang=tag;
      demoLang=Object.hasOwn(examples,lang)?lang:'en';
      const direction=lang==='ar'||lang==='he'?'rtl':'ltr';
      for(const n of [button,dialog]){
        n.setAttribute('lang',lang);
        n.setAttribute('dir',direction);
        for(const el of n.querySelectorAll('[data-bw]'))el.textContent=text(el.dataset.bw);
      }
      for(const el of [...fields,get('before'),get('after'),get('note')])el.setAttribute('dir','auto');
      get('a').placeholder=text('firstHint');get('b').placeholder=text('secondHint');
      // Keep focus on the active example during an interface language change.
      const group=get('examples');
      for(const [i,item] of examples[demoLang].entries()){
        let b=group.children[i];
        if(!b){
          b=document.createElement('button');
          b.type='button';b.addEventListener('click',()=>mode(i));
          group.append(b);
        }
        b.setAttribute('lang',demoLang);
        b.setAttribute('dir','auto');
        b.textContent=item[0];
      }
    }
    function refresh(){
      const tag=uiLanguage();
      if(lang!==tag){
        localize(tag);
        if(dialog.open&&!composing)mode(demo);
        else if(dialog.open)get('note').setAttribute('lang',lang);
      }
      if(!dialog.open)return;
      get('changed').hidden=source()===initial;
      editorActions();
    }
    function reset(){
      clearResult();initial='';current=['',''];demo=null;composing=false;
      lastField=null;
      showExamples(false);
      for(const el of fields){el.value='';el.removeAttribute('autofocus');}
      for(const history of histories)history?.reset();
      get('symbols').checked=false;get('changed').hidden=true;
    }
    // Only scroll the dialog itself. A potentially hidden text field must be usable
    // immediately, including with a larger font and the sticky close control above it.
    function focusField(field){
      lastField=field;
      field.focus({preventScroll:true});
      if(!dialog.open||!field.getBoundingClientRect||!dialog.clientHeight)return;
      const top=dialog.querySelector('.bw-bar').getBoundingClientRect().bottom+6;
      const bottom=dialog.getBoundingClientRect().top+dialog.clientTop+dialog.clientHeight-8;
      const box=field.getBoundingClientRect();
      const caption=field.closest('label')?.getBoundingClientRect();
      if(box.top>=top&&box.bottom<=bottom)return;
      const start=caption&&box.bottom-caption.top<=bottom-top?caption.top:box.top;
      const space=Math.max(0,bottom-top-(box.bottom-start));
      dialog.scrollTop+=start-top-Math.round(space*.56);
    }
    function open(){
      if(dialog.open)return;
      reset();localize();initial=source();current[0]=initial;fields[0].value=initial;histories[0]?.reset(initial);
      mode(null);
      const target=fields[initial?1:0];
      target.setAttribute('autofocus','');
      dialog.showModal();
      dialog.scrollTop=0;
      focusField(target);
    }
    fields.forEach((field,index)=>{
      field.addEventListener('focus',()=>{lastField=field;});
      field.addEventListener('compositionstart',()=>{composing=true;});
      field.addEventListener('compositionend',()=>{composing=false;read({inputType:'insertCompositionText'});});
      function read(ev){
        current[index]=histories[index]?.read(current[index],ev.inputType)??field.value;
        clearResult();
        lastField=field;
        editorActions();
        if(!composing)timer=setTimeout(update,95);
      }
      field.addEventListener('input',read);
    });
    get('jump').addEventListener('click',()=>{
      get('status').focus({preventScroll:true});
      get('status').scrollIntoView({block:'start'});
    });
    get('examples-toggle').addEventListener('click',()=>showExamples(get('examples').hidden));
    get('own').addEventListener('click',()=>{
      showExamples(false);
      mode(null);
      focusField(lastField||fields[current[0]?1:0]);
    });
    get('edit').addEventListener('click',()=>focusField(lastField||fields[1]));
    get('empty').addEventListener('click',()=>{
      for(const f of fields)f.value='';
      for(const history of histories)history?.reset();
      current=['',''];mode(null);focusField(fields[0]);
    });
    get('restore').addEventListener('click',()=>{
      initial=source();fields[0].value=current[0]=initial;histories[0]?.reset(initial);
      refresh();mode(null);focusField(fields[1]);
    });
    get('symbols').addEventListener('change',paint);
    get('close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{if(!dialog.open){reset();localize();button.focus({preventScroll:true});}});
    dialog.addEventListener('keydown',ev=>{
      ev.stopPropagation();
      // This dialog is local. Do not forward the send shortcut or let a
      // held Enter activate a focused control after closing the dialog.
      if(ev.key==='Enter'&&(ev.ctrlKey||ev.metaKey)&&!(ev.ctrlKey&&ev.metaKey)&&
         !ev.shiftKey&&!ev.altKey&&!composing&&!ev.isComposing&&ev.keyCode!==229)ev.preventDefault();
    });
    button.addEventListener('click',open);
    localize();
    return {refresh,open};
  }
  const api=Object.freeze({compare,tokens,examples,showSpaces,mount,LIMIT});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.BeforewordCompare=api;
})(globalThis);

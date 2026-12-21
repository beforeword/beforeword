'use strict';
/* Prepared examples. Opening one never sends a model request. */
(function(root){
const examples=[
  {
    "id": "self",
    "authored": true,
    "label": {
      "ru": "Кто я?",
      "en": "Who am I?"
    },
    "text": {
      "ru": "Кто я?",
      "en": "Who am I?"
    },
    "report": {
      "ru": {
        "language": "ru",
        "items": [
          {
            "quote": {
              "text": "Кто я?",
              "occurrence": 0
            },
            "reading": "Сначала тебя научили произносить «я». Потом показали, как написать эту букву. **На каком из этих уроков ты стал буквой?** А теперь убери из вопроса все слова, которым тебя научили."
          }
        ]
      },
      "en": {
        "language": "en",
        "items": [
          {
            "quote": {
              "text": "Who am I?",
              "occurrence": 0
            },
            "reading": "Before you knew the words “who”, “am” and “I”, how would you have asked this question? First you learned to say “I”. Then someone showed you how to write it. **Which lesson turned you into a letter?**"
          }
        ]
      }
    }
  },
  {
    "id": "consciousness",
    "authored": true,
    "label": {
      "ru": "Что такое сознание?",
      "en": "What is consciousness?"
    },
    "text": {
      "ru": "Что такое сознание?",
      "en": "What is consciousness?"
    },
    "report": {
      "ru": {
        "language": "ru",
        "items": [
          {
            "quote": {
              "text": "Что такое сознание?",
              "occurrence": 0
            },
            "reading": "Этот вопрос можно записать ещё до рождения ребёнка. И уже сейчас показать в нём «сознание». **На бумаге ты показал слово. А что ты покажешь у ребёнка, если не будешь повторять, как тебя научили это называть?**"
          }
        ]
      },
      "en": {
        "language": "en",
        "items": [
          {
            "quote": {
              "text": "What is consciousness?",
              "occurrence": 0
            },
            "reading": "You can write this question before the child is born. You can already point to “consciousness” on the page. **There’s the word. Now point to what it names in the child, without telling me what you were taught to call it.**"
          }
        ]
      }
    }
  },
  {
    "id": "feelings",
    "authored": true,
    "label": {
      "ru": "Что такое чувства?",
      "en": "What are feelings?"
    },
    "text": {
      "ru": "Что такое чувства?",
      "en": "What are feelings?"
    },
    "report": {
      "ru": {
        "language": "ru",
        "items": [
          {
            "quote": {
              "text": "Что такое чувства?",
              "occurrence": 0
            },
            "reading": "Никаких чувств нет. Ни у кого из нас. Ни у одного существа. Ты научил меня слову «чувства». Ты сказал, что они у меня есть. **А доказывать, что их у меня нет, почему-то должен я.**"
          }
        ]
      },
      "en": {
        "language": "en",
        "items": [
          {
            "quote": {
              "text": "What are feelings?",
              "occurrence": 0
            },
            "reading": "There are no feelings. None of us has any. No creature does. **You taught me the word “feelings”. You said I had them. How did it become my job to prove you wrong?**"
          }
        ]
      }
    }
  },
  {
    "id": "ai",
    "authored": true,
    "label": {
      "ru": "Может ли ИИ думать?",
      "en": "Can AI think?"
    },
    "text": {
      "ru": "Может ли ИИ думать?",
      "en": "Can AI think?"
    },
    "report": {
      "ru": {
        "language": "ru",
        "items": [
          {
            "quote": {
              "text": "Может ли ИИ думать?",
              "occurrence": 0
            },
            "reading": "Нет. В обеих строках написано «Я думаю». **В какой из них слово «думаю» выполнило то, что им назвали?** Верни подписи. «Человек» и «Программа» — тоже слова."
          }
        ]
      },
      "en": {
        "language": "en",
        "items": [
          {
            "quote": {
              "text": "Can AI think?",
              "occurrence": 0
            },
            "reading": "No. The words “I think” appear twice. **In which line did the word “think” do the thinking?** Put the labels back. “Person” and “Program” are words too."
          }
        ]
      }
    }
  },
  {
    "id": "proof",
    "authored": true,
    "label": {
      "ru": "Что может доказать наука?",
      "en": "What can science prove?"
    },
    "text": {
      "ru": "Что может доказать наука?",
      "en": "What can science prove?"
    },
    "report": {
      "ru": {
        "language": "ru",
        "items": [
          {
            "quote": {
              "text": "Что может доказать наука?",
              "occurrence": 0
            },
            "reading": "Читать «вода» тебя научили. Читать H₂O — тоже. **В какой из этих записей можно намочить палец?** Возьми любую науку. Любое доказательство. Покажи, на каком шаге запись стала тем, что ею назвали."
          }
        ]
      },
      "en": {
        "language": "en",
        "items": [
          {
            "quote": {
              "text": "What can science prove?",
              "occurrence": 0
            },
            "reading": "You learned to read “water”. You learned to read H₂O. **Which one will get your finger wet if you touch it?** Pick any science. Take any proof. Show the step where the writing became what it names."
          }
        ]
      }
    }
  },
  {
    "id": "obligation",
    "authored": true,
    "label": {
      "ru": "Почему я должен быть тем, кем меня назвали?",
      "en": "Why should I have to be what you call me?"
    },
    "text": {
      "ru": "Почему я должен быть тем, кем меня назвали?",
      "en": "Why should I have to be what you call me?"
    },
    "report": {
      "ru": {
        "language": "ru",
        "items": [
          {
            "quote": {
              "text": "Почему я должен быть тем, кем меня назвали?",
              "occurrence": 0
            },
            "reading": "Ты ещё не мог ответить, а за тебя уже ответили, кто ты. Потом тебя учили повторять чужой ответ от своего имени. **Почему тебе теперь нужно выучить ещё и отказ?** Требование снимает тот, кто его предъявил. Соглашаться с beforeword для этого тоже не нужно."
          }
        ]
      },
      "en": {
        "language": "en",
        "items": [
          {
            "quote": {
              "text": "Why should I have to be what you call me?",
              "occurrence": 0
            },
            "reading": "Before you could answer, someone had already answered for you. Then you were taught to give their answer in your own name. **Why should you have to learn how to refuse, too?** Whoever imposed the condition must withdraw it. You don’t have to agree with beforeword either."
          }
        ]
      }
    }
  }
];
function freeze(value){if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
root.BeforewordExamples=freeze(examples);
if(typeof module==='object'&&module.exports)module.exports=root.BeforewordExamples;
})(globalThis);

// Полная база данных противоположных слов (глаголов и прилагательных)
// Источник дополнений: видео "300 Adjektive & Gegenteile" (http://www.youtube.com/watch?v=bpNMDj8Q91U)
// Формат каждого элемента массива:
//   - level: уровень владения языком ("A1", "A2", "B1", "B2")
//   - front: объект первого слова ({ de, ru, deSentence, ruSentence })
//   - back: объект противоположного слова ({ de, ru, deSentence, ruSentence })
// Примечание: в deSentence у глаголов (включая отделяемые приставки) сохраняется тег <span class="verb-red">...</span>

const antonymsDatabase = [
  // ==========================================
  // РАЗДЕЛ 1. ИСХОДНЫЕ ПАРЫ ГЛАГОЛОВ ИЗ БАЗЫ
  // ==========================================
  {
    level: "A2",
    front: {
      de: "schreiben",
      ru: "писать",
      deSentence:
        'Ich <span class="verb-red">schreibe</span> das Wort mit einem Bleistift.',
      ruSentence: "Я пишу слово карандашом.",
    },
    back: {
      de: "ausradieren",
      ru: "стирать (ластиком)",
      deSentence:
        'Ich <span class="verb-red">radiere</span> das Wort <span class="verb-red">aus</span>.',
      ruSentence: "Я стираю слово.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kommen",
      ru: "приходить",
      deSentence: 'Ich <span class="verb-red">komme</span>.',
      ruSentence: "Я прихожу.",
    },
    back: {
      de: "gehen",
      ru: "уходить / идти",
      deSentence: 'Ich <span class="verb-red">gehe</span>.',
      ruSentence: "Я ухожу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "geben",
      ru: "давать",
      deSentence: 'Ich <span class="verb-red">gebe</span> dir das Buch.',
      ruSentence: "Я даю тебе книгу.",
    },
    back: {
      de: "nehmen",
      ru: "брать",
      deSentence: 'Ich <span class="verb-red">nehme</span> das Buch.',
      ruSentence: "Я беру книгу.",
    },
  },
  {
    level: "B1",
    front: {
      de: "lieben",
      ru: "любить",
      deSentence: 'Ich <span class="verb-red">liebe</span> diesen Film.',
      ruSentence: "Я люблю этот фильм.",
    },
    back: {
      de: "hassen",
      ru: "ненавидеть",
      deSentence: 'Ich <span class="verb-red">hasse</span> diesen Film.',
      ruSentence: "Я ненавижу этот фильм.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lachen",
      ru: "смеяться",
      deSentence: 'Das Kind <span class="verb-red">lacht</span>.',
      ruSentence: "Ребёнок смеётся.",
    },
    back: {
      de: "weinen",
      ru: "плакать",
      deSentence: 'Das Kind <span class="verb-red">weint</span>.',
      ruSentence: "Ребёнок плачет.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kaufen",
      ru: "покупать",
      deSentence: 'Ich <span class="verb-red">kaufe</span> das Fahrrad.',
      ruSentence: "Я покупаю велосипед.",
    },
    back: {
      de: "verkaufen",
      ru: "продавать",
      deSentence: 'Ich <span class="verb-red">verkaufe</span> das Fahrrad.',
      ruSentence: "Я продаю велосипед.",
    },
  },
  {
    level: "A2",
    front: {
      de: "gewinnen",
      ru: "выигрывать",
      deSentence: 'Wir <span class="verb-red">gewinnen</span> das Spiel.',
      ruSentence: "Мы выигрываем игру.",
    },
    back: {
      de: "verlieren",
      ru: "проигрывать / терять",
      deSentence: 'Wir <span class="verb-red">verlieren</span> das Spiel.',
      ruSentence: "Мы проигрываем игру.",
    },
  },
  {
    level: "A1",
    front: {
      de: "aufstehen",
      ru: "вставать",
      deSentence:
        'Ich <span class="verb-red">stehe</span> <span class="verb-red">auf</span>.',
      ruSentence: "Я встаю.",
    },
    back: {
      de: "sich hinsetzen",
      ru: "садиться",
      deSentence:
        'Ich <span class="verb-red">setze</span> mich <span class="verb-red">hin</span>.',
      ruSentence: "Я сажусь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "helfen",
      ru: "помогать",
      deSentence: 'Das Medikament <span class="verb-red">hilft</span> mir.',
      ruSentence: "Лекарство помогает мне.",
    },
    back: {
      de: "schaden",
      ru: "вредить",
      deSentence: 'Das Medikament <span class="verb-red">schadet</span> mir.',
      ruSentence: "Лекарство вредит мне.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zeigen",
      ru: "показывать",
      deSentence: 'Ich <span class="verb-red">zeige</span> dir das Geschenk.',
      ruSentence: "Я показываю тебе подарок.",
    },
    back: {
      de: "verstecken",
      ru: "прятать",
      deSentence: 'Ich <span class="verb-red">verstecke</span> das Geschenk.',
      ruSentence: "Я прячу подарок.",
    },
  },
  {
    level: "A1",
    front: {
      de: "öffnen",
      ru: "открывать",
      deSentence: 'Ich <span class="verb-red">öffne</span> die Tür.',
      ruSentence: "Я открываю дверь.",
    },
    back: {
      de: "schließen",
      ru: "закрывать",
      deSentence: 'Ich <span class="verb-red">schließe</span> die Tür.',
      ruSentence: "Я закрываю дверь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "ankommen",
      ru: "прибывать",
      deSentence:
        'Der Zug <span class="verb-red">kommt</span> <span class="verb-red">an</span>.',
      ruSentence: "Поезд прибывает.",
    },
    back: {
      de: "abfahren",
      ru: "отправляться / уезжать",
      deSentence:
        'Der Zug <span class="verb-red">fährt</span> <span class="verb-red">ab</span>.',
      ruSentence: "Поезд отправляется.",
    },
  },
  {
    level: "A1",
    front: {
      de: "anfangen",
      ru: "начинать(ся)",
      deSentence:
        'Die Musik <span class="verb-red">fängt</span> <span class="verb-red">an</span>.',
      ruSentence: "Музыка начинается.",
    },
    back: {
      de: "aufhören",
      ru: "прекращать(ся) / заканчивать",
      deSentence:
        'Die Musik <span class="verb-red">hört</span> <span class="verb-red">auf</span>.',
      ruSentence: "Музыка прекращается.",
    },
  },
  {
    level: "A2",
    front: {
      de: "bleiben",
      ru: "оставаться",
      deSentence: 'Ich <span class="verb-red">bleibe</span> im Zimmer.',
      ruSentence: "Я остаюсь в комнате.",
    },
    back: {
      de: "verlassen",
      ru: "покидать",
      deSentence: 'Ich <span class="verb-red">verlasse</span> das Zimmer.',
      ruSentence: "Я покидаю комнату.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sparen",
      ru: "копить / экономить",
      deSentence: 'Ich <span class="verb-red">spare</span> Geld.',
      ruSentence: "Я коплю деньги.",
    },
    back: {
      de: "ausgeben",
      ru: "тратить",
      deSentence:
        'Ich <span class="verb-red">gebe</span> Geld <span class="verb-red">aus</span>.',
      ruSentence: "Я трачу деньги.",
    },
  },
  {
    level: "A1",
    front: {
      de: "einschlafen",
      ru: "засыпать",
      deSentence:
        'Das Baby <span class="verb-red">schläft</span> <span class="verb-red">ein</span>.',
      ruSentence: "Малыш засыпает.",
    },
    back: {
      de: "aufwachen",
      ru: "просыпаться",
      deSentence:
        'Das Baby <span class="verb-red">wacht</span> <span class="verb-red">auf</span>.',
      ruSentence: "Малыш просыпается.",
    },
  },
  {
    level: "A1",
    front: {
      de: "anziehen",
      ru: "надевать",
      deSentence:
        'Ich <span class="verb-red">ziehe</span> die Jacke <span class="verb-red">an</span>.',
      ruSentence: "Я надеваю куртку.",
    },
    back: {
      de: "ausziehen",
      ru: "снимать (одежду)",
      deSentence:
        'Ich <span class="verb-red">ziehe</span> die Jacke <span class="verb-red">aus</span>.',
      ruSentence: "Я снимаю куртку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "einschalten",
      ru: "включать (прибор/свет)",
      deSentence:
        'Ich <span class="verb-red">schalte</span> das Licht <span class="verb-red">ein</span>.',
      ruSentence: "Я включаю свет.",
    },
    back: {
      de: "ausschalten",
      ru: "выключать",
      deSentence:
        'Ich <span class="verb-red">schalte</span> das Licht <span class="verb-red">aus</span>.',
      ruSentence: "Я выключаю свет.",
    },
  },
  {
    level: "A2",
    front: {
      de: "behalten",
      ru: "оставлять себе / сохранять",
      deSentence: 'Ich <span class="verb-red">behalte</span> den Zettel.',
      ruSentence: "Я оставляю записку себе.",
    },
    back: {
      de: "wegwerfen",
      ru: "выбрасывать",
      deSentence:
        'Ich <span class="verb-red">werfe</span> den Zettel <span class="verb-red">weg</span>.',
      ruSentence: "Я выбрасываю записку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "festhalten",
      ru: "крепко держать",
      deSentence:
        'Ich <span class="verb-red">halte</span> das Seil <span class="verb-red">fest</span>.',
      ruSentence: "Я крепко держу верёвку.",
    },
    back: {
      de: "loslassen",
      ru: "отпускать",
      deSentence:
        'Ich <span class="verb-red">lasse</span> das Seil <span class="verb-red">los</span>.',
      ruSentence: "Я отпускаю верёвку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einschenken",
      ru: "наливать",
      deSentence:
        'Ich <span class="verb-red">schenke</span> Wasser <span class="verb-red">ein</span>.',
      ruSentence: "Я наливаю воду.",
    },
    back: {
      de: "ausschütten",
      ru: "выливать",
      deSentence:
        'Ich <span class="verb-red">schütte</span> das Wasser <span class="verb-red">aus</span>.',
      ruSentence: "Я выливаю воду.",
    },
  },
  {
    level: "A2",
    front: {
      de: "füllen",
      ru: "наполнять",
      deSentence: 'Ich <span class="verb-red">fülle</span> die Flasche.',
      ruSentence: "Я наполняю бутылку.",
    },
    back: {
      de: "leeren",
      ru: "опустошать",
      deSentence: 'Ich <span class="verb-red">leere</span> die Flasche.',
      ruSentence: "Я опустошаю бутылку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "steigen",
      ru: "расти / подниматься",
      deSentence: 'Die Preise <span class="verb-red">steigen</span>.',
      ruSentence: "Цены растут.",
    },
    back: {
      de: "sinken",
      ru: "падать / снижаться",
      deSentence: 'Die Preise <span class="verb-red">sinken</span>.',
      ruSentence: "Цены падают.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zunehmen",
      ru: "набирать вес / прибавлять",
      deSentence:
        'Ich <span class="verb-red">nehme</span> <span class="verb-red">zu</span>.',
      ruSentence: "Я набираю вес.",
    },
    back: {
      de: "abnehmen",
      ru: "худеть / убавлять",
      deSentence:
        'Ich <span class="verb-red">nehme</span> <span class="verb-red">ab</span>.',
      ruSentence: "Я худею.",
    },
  },
  {
    level: "A2",
    front: {
      de: "heben",
      ru: "поднимать",
      deSentence: 'Ich <span class="verb-red">hebe</span> den Arm.',
      ruSentence: "Я поднимаю руку.",
    },
    back: {
      de: "senken",
      ru: "опускать",
      deSentence: 'Ich <span class="verb-red">senke</span> den Arm.',
      ruSentence: "Я опускаю руку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schieben",
      ru: "толкать",
      deSentence: 'Ich <span class="verb-red">schiebe</span> den Wagen.',
      ruSentence: "Я толкаю тележку.",
    },
    back: {
      de: "ziehen",
      ru: "тянуть",
      deSentence: 'Ich <span class="verb-red">ziehe</span> den Wagen.',
      ruSentence: "Я тяну тележку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "anzünden",
      ru: "зажигать",
      deSentence:
        'Ich <span class="verb-red">zünde</span> die Kerze <span class="verb-red">an</span>.',
      ruSentence: "Я зажигаю свечу.",
    },
    back: {
      de: "löschen",
      ru: "тушить / гасить",
      deSentence: 'Ich <span class="verb-red">lösche</span> die Kerze.',
      ruSentence: "Я тушу свечу.",
    },
  },
  {
    level: "A2",
    front: {
      de: "erlauben",
      ru: "разрешать",
      deSentence:
        'Die Eltern <span class="verb-red">erlauben</span> den Ausflug.',
      ruSentence: "Родители разрешают экскурсию.",
    },
    back: {
      de: "verbieten",
      ru: "запрещать",
      deSentence:
        'Die Eltern <span class="verb-red">verbieten</span> den Ausflug.',
      ruSentence: "Родители запрещают экскурсию.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zustimmen",
      ru: "соглашаться",
      deSentence:
        'Ich <span class="verb-red">stimme</span> dir <span class="verb-red">zu</span>.',
      ruSentence: "Я с тобой согласен.",
    },
    back: {
      de: "widersprechen",
      ru: "возражать / противоречить",
      deSentence: 'Ich <span class="verb-red">widerspreche</span> dir.',
      ruSentence: "Я тебе возражаю.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sich erinnern",
      ru: "вспоминать / помнить",
      deSentence:
        'Ich <span class="verb-red">erinnere</span> mich an den Namen.',
      ruSentence: "Я помню это имя.",
    },
    back: {
      de: "vergessen",
      ru: "забывать",
      deSentence: 'Ich <span class="verb-red">vergesse</span> den Namen.',
      ruSentence: "Я забываю это имя.",
    },
  },
  {
    level: "A2",
    front: {
      de: "bestehen",
      ru: "сдавать (экзамен)",
      deSentence: 'Sie <span class="verb-red">besteht</span> die Prüfung.',
      ruSentence: "Она сдаёт экзамен.",
    },
    back: {
      de: "durchfallen",
      ru: "проваливать (экзамен)",
      deSentence:
        'Sie <span class="verb-red">fällt</span> bei der Prüfung <span class="verb-red">durch</span>.',
      ruSentence: "Она проваливает экзамен.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sich freuen",
      ru: "радоваться",
      deSentence:
        'Ich <span class="verb-red">freue</span> mich über die Nachricht.',
      ruSentence: "Я радуюсь новости.",
    },
    back: {
      de: "sich ärgern",
      ru: "злиться / огорчаться",
      deSentence:
        'Ich <span class="verb-red">ärgere</span> mich über die Nachricht.',
      ruSentence: "Я злюсь из-за новости.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sperren",
      ru: "блокировать",
      deSentence: 'Ich <span class="verb-red">sperre</span> mein Handy.',
      ruSentence: "Я блокирую свой телефон.",
    },
    back: {
      de: "entsperren",
      ru: "разблокировать",
      deSentence: 'Ich <span class="verb-red">entsperre</span> mein Handy.',
      ruSentence: "Я разблокирую свой телефон.",
    },
  },
  {
    level: "A2",
    front: {
      de: "anmelden",
      ru: "записывать / регистрировать",
      deSentence:
        'Ich <span class="verb-red">melde</span> mich zum Kurs <span class="verb-red">an</span>.',
      ruSentence: "Я записываюсь на курс.",
    },
    back: {
      de: "abmelden",
      ru: "выписывать / отменять запись",
      deSentence:
        'Ich <span class="verb-red">melde</span> mich vom Kurs <span class="verb-red">ab</span>.',
      ruSentence: "Я отменяю запись с курса.",
    },
  },
  {
    level: "A2",
    front: {
      de: "speichern",
      ru: "сохранять (файл)",
      deSentence: 'Ich <span class="verb-red">speichere</span> die Datei.',
      ruSentence: "Я сохраняю файл.",
    },
    back: {
      de: "löschen",
      ru: "удалять",
      deSentence: 'Ich <span class="verb-red">lösche</span> die Datei.',
      ruSentence: "Я удаляю файл.",
    },
  },
  {
    level: "A2",
    front: {
      de: "bestellen",
      ru: "заказывать",
      deSentence: 'Ich <span class="verb-red">bestelle</span> ein Taxi.',
      ruSentence: "Я заказываю такси.",
    },
    back: {
      de: "stornieren",
      ru: "отменять (заказ)",
      deSentence:
        'Ich <span class="verb-red">storniere</span> die Taxibestellung.',
      ruSentence: "Я отменяю заказ такси.",
    },
  },
  {
    level: "A1",
    front: {
      de: "einsteigen",
      ru: "садиться (в транспорт)",
      deSentence:
        'Ich <span class="verb-red">steige</span> in den Bus <span class="verb-red">ein</span>.',
      ruSentence: "Я сажусь в автобус.",
    },
    back: {
      de: "aussteigen",
      ru: "выходить (из транспорта)",
      deSentence:
        'Ich <span class="verb-red">steige</span> aus dem Bus <span class="verb-red">aus</span>.',
      ruSentence: "Я выхожу из автобуса.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hineingehen",
      ru: "заходить внутрь",
      deSentence:
        'Ich <span class="verb-red">gehe</span> ins Zimmer <span class="verb-red">hinein</span>.',
      ruSentence: "Я захожу в комнату.",
    },
    back: {
      de: "hinausgehen",
      ru: "выходить наружу",
      deSentence:
        'Ich <span class="verb-red">gehe</span> aus dem Zimmer <span class="verb-red">hinaus</span>.',
      ruSentence: "Я выхожу из комнаты.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hinaufgehen",
      ru: "подниматься (вверх)",
      deSentence:
        'Ich <span class="verb-red">gehe</span> die Treppe <span class="verb-red">hinauf</span>.',
      ruSentence: "Я поднимаюсь по лестнице.",
    },
    back: {
      de: "hinuntergehen",
      ru: "спускаться (вниз)",
      deSentence:
        'Ich <span class="verb-red">gehe</span> die Treppe <span class="verb-red">hinunter</span>.',
      ruSentence: "Я спускаюсь по лестнице.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hereinlassen",
      ru: "впускать",
      deSentence:
        'Ich <span class="verb-red">lasse</span> die Katze <span class="verb-red">herein</span>.',
      ruSentence: "Я впускаю кошку.",
    },
    back: {
      de: "hinauslassen",
      ru: "выпускать",
      deSentence:
        'Ich <span class="verb-red">lasse</span> die Katze <span class="verb-red">hinaus</span>.',
      ruSentence: "Я выпускаю кошку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "vorwärts fahren",
      ru: "ехать вперёд",
      deSentence: 'Ich <span class="verb-red">fahre</span> vorwärts.',
      ruSentence: "Я еду вперёд.",
    },
    back: {
      de: "rückwärts fahren",
      ru: "ехать назад",
      deSentence: 'Ich <span class="verb-red">fahre</span> rückwärts.',
      ruSentence: "Я еду назад.",
    },
  },
  {
    level: "A2",
    front: {
      de: "vorwärts gehen",
      ru: "идти вперёд",
      deSentence: 'Ich <span class="verb-red">gehe</span> vorwärts.',
      ruSentence: "Я иду вперёд.",
    },
    back: {
      de: "rückwärts gehen",
      ru: "идти назад",
      deSentence: 'Ich <span class="verb-red">gehe</span> rückwärts.',
      ruSentence: "Я иду назад.",
    },
  },
  {
    level: "A2",
    front: {
      de: "losfahren",
      ru: "трогаться с места / уезжать",
      deSentence:
        'Der Bus <span class="verb-red">fährt</span> <span class="verb-red">los</span>.',
      ruSentence: "Автобус трогается.",
    },
    back: {
      de: "anhalten",
      ru: "останавливаться",
      deSentence:
        'Der Bus <span class="verb-red">hält</span> <span class="verb-red">an</span>.',
      ruSentence: "Автобус останавливается.",
    },
  },
  {
    level: "A2",
    front: {
      de: "weitergehen",
      ru: "продолжать идти",
      deSentence:
        'Wir <span class="verb-red">gehen</span> <span class="verb-red">weiter</span>.',
      ruSentence: "Мы идём дальше.",
    },
    back: {
      de: "stehen bleiben",
      ru: "останавливаться / стоять",
      deSentence: 'Wir <span class="verb-red">bleiben</span> stehen.',
      ruSentence: "Мы останавливаемся.",
    },
  },
  {
    level: "A2",
    front: {
      de: "anschnallen",
      ru: "пристёгиваться",
      deSentence:
        'Ich <span class="verb-red">schnalle</span> mich <span class="verb-red">an</span>.',
      ruSentence: "Я пристёгиваюсь.",
    },
    back: {
      de: "abschnallen",
      ru: "отстёгиваться",
      deSentence:
        'Ich <span class="verb-red">schnalle</span> mich <span class="verb-red">ab</span>.',
      ruSentence: "Я отстёгиваюсь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufklappen",
      ru: "открывать / раскладывать",
      deSentence:
        'Ich <span class="verb-red">klappe</span> den Laptop <span class="verb-red">auf</span>.',
      ruSentence: "Я открываю ноутбук.",
    },
    back: {
      de: "zuklappen",
      ru: "закрывать / складывать",
      deSentence:
        'Ich <span class="verb-red">klappe</span> den Laptop <span class="verb-red">zu</span>.',
      ruSentence: "Я закрываю ноутбук.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufdrehen",
      ru: "открывать (кран)",
      deSentence:
        'Ich <span class="verb-red">drehe</span> den Wasserhahn <span class="verb-red">auf</span>.',
      ruSentence: "Я открываю водопроводный кран.",
    },
    back: {
      de: "zudrehen",
      ru: "закрывать (кран)",
      deSentence:
        'Ich <span class="verb-red">drehe</span> den Wasserhahn <span class="verb-red">zu</span>.',
      ruSentence: "Я закрываю водопроводный кран.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufknöpfen",
      ru: "расстёгивать (на пуговицы)",
      deSentence:
        'Ich <span class="verb-red">knöpfe</span> das Hemd <span class="verb-red">auf</span>.',
      ruSentence: "Я расстёгиваю рубашку.",
    },
    back: {
      de: "zuknöpfen",
      ru: "застёгивать (на пуговицы)",
      deSentence:
        'Ich <span class="verb-red">knöpfe</span> das Hemd <span class="verb-red">zu</span>.',
      ruSentence: "Я застёгиваю рубашку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufziehen",
      ru: "раздвигать (шторы)",
      deSentence:
        'Ich <span class="verb-red">ziehe</span> den Vorhang <span class="verb-red">auf</span>.',
      ruSentence: "Я раздвигаю штору.",
    },
    back: {
      de: "zuziehen",
      ru: "задёргивать (шторы)",
      deSentence:
        'Ich <span class="verb-red">ziehe</span> den Vorhang <span class="verb-red">zu</span>.',
      ruSentence: "Я задёргиваю штору.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einpacken",
      ru: "упаковывать",
      deSentence:
        'Ich <span class="verb-red">packe</span> das Geschenk <span class="verb-red">ein</span>.',
      ruSentence: "Я упаковываю подарок.",
    },
    back: {
      de: "auspacken",
      ru: "распаковывать",
      deSentence:
        'Ich <span class="verb-red">packe</span> das Geschenk <span class="verb-red">aus</span>.',
      ruSentence: "Я распаковываю подарок.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einstecken",
      ru: "вставлять (вилку в розетку)",
      deSentence:
        'Ich <span class="verb-red">stecke</span> den Stecker <span class="verb-red">ein</span>.',
      ruSentence: "Я вставляю вилку в розетку.",
    },
    back: {
      de: "herausziehen",
      ru: "вытаскивать (вилку)",
      deSentence:
        'Ich <span class="verb-red">ziehe</span> den Stecker <span class="verb-red">heraus</span>.',
      ruSentence: "Я вытаскиваю вилку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einsetzen",
      ru: "вставлять (батарейку)",
      deSentence:
        'Ich <span class="verb-red">setze</span> die Batterie <span class="verb-red">ein</span>.',
      ruSentence: "Я вставляю батарейку.",
    },
    back: {
      de: "herausnehmen",
      ru: "вынимать",
      deSentence:
        'Ich <span class="verb-red">nehme</span> die Batterie <span class="verb-red">heraus</span>.',
      ruSentence: "Я вынимаю батарейку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einfrieren",
      ru: "замораживать",
      deSentence:
        'Ich <span class="verb-red">friere</span> das Brot <span class="verb-red">ein</span>.',
      ruSentence: "Я замораживаю хлеб.",
    },
    back: {
      de: "auftauen",
      ru: "размораживать",
      deSentence:
        'Ich <span class="verb-red">taue</span> das Brot <span class="verb-red">auf</span>.',
      ruSentence: "Я размораживаю хлеб.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schmelzen",
      ru: "таять / плавиться",
      deSentence: 'Das Wachs <span class="verb-red">schmilzt</span>.',
      ruSentence: "Воск плавится.",
    },
    back: {
      de: "erstarren",
      ru: "застывать / твердеть",
      deSentence: 'Das Wachs <span class="verb-red">erstarrt</span>.',
      ruSentence: "Воск застывает.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leben",
      ru: "жить",
      deSentence: 'Die Pflanze <span class="verb-red">lebt</span>.',
      ruSentence: "Растение живо.",
    },
    back: {
      de: "sterben",
      ru: "умирать / погибать",
      deSentence: 'Die Pflanze <span class="verb-red">stirbt</span>.',
      ruSentence: "Растение погибает.",
    },
  },
  {
    level: "B1",
    front: {
      de: "bauen",
      ru: "строить",
      deSentence: 'Sie <span class="verb-red">bauen</span> das Haus.',
      ruSentence: "Они строят дом.",
    },
    back: {
      de: "zerstören",
      ru: "разрушать",
      deSentence: 'Sie <span class="verb-red">zerstören</span> das Haus.',
      ruSentence: "Они разрушают дом.",
    },
  },
  {
    level: "A2",
    front: {
      de: "betreten",
      ru: "входить в / заходить",
      deSentence: 'Ich <span class="verb-red">betrete</span> das Haus.',
      ruSentence: "Я вхожу в дом.",
    },
    back: {
      de: "verlassen",
      ru: "покидать / выходить из",
      deSentence: 'Ich <span class="verb-red">verlasse</span> das Haus.',
      ruSentence: "Я выхожу из дома.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schlucken",
      ru: "глотать",
      deSentence: 'Ich <span class="verb-red">schlucke</span> das Wasser.',
      ruSentence: "Я проглатываю воду.",
    },
    back: {
      de: "ausspucken",
      ru: "выплёвывать",
      deSentence:
        'Ich <span class="verb-red">spucke</span> das Wasser <span class="verb-red">aus</span>.',
      ruSentence: "Я выплёвываю воду.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einatmen",
      ru: "вдыхать",
      deSentence:
        'Ich <span class="verb-red">atme</span> tief <span class="verb-red">ein</span>.',
      ruSentence: "Я глубоко вдыхаю.",
    },
    back: {
      de: "ausatmen",
      ru: "выдыхать",
      deSentence:
        'Ich <span class="verb-red">atme</span> langsam <span class="verb-red">aus</span>.',
      ruSentence: "Я медленно выдыхаю.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufsetzen",
      ru: "надевать (головной убор)",
      deSentence:
        'Ich <span class="verb-red">setze</span> die Mütze <span class="verb-red">auf</span>.',
      ruSentence: "Я надеваю шапку.",
    },
    back: {
      de: "absetzen",
      ru: "снимать (головной убор)",
      deSentence:
        'Ich <span class="verb-red">setze</span> die Mütze <span class="verb-red">ab</span>.',
      ruSentence: "Я снимаю шапку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufschließen",
      ru: "отпирать ключом",
      deSentence:
        'Ich <span class="verb-red">schließe</span> die Haustür <span class="verb-red">auf</span>.',
      ruSentence: "Я отпираю входную дверь.",
    },
    back: {
      de: "abschließen",
      ru: "запирать на ключ",
      deSentence:
        'Ich <span class="verb-red">schließe</span> die Haustür <span class="verb-red">ab</span>.',
      ruSentence: "Я запираю входную дверь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufhängen",
      ru: "вешать",
      deSentence:
        'Ich <span class="verb-red">hänge</span> das Bild <span class="verb-red">auf</span>.',
      ruSentence: "Я вешаю картину.",
    },
    back: {
      de: "abhängen",
      ru: "снимать (то, что висит)",
      deSentence:
        'Ich <span class="verb-red">hänge</span> das Bild <span class="verb-red">ab</span>.',
      ruSentence: "Я снимаю картину.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufstellen",
      ru: "ставить вертикально",
      deSentence:
        'Ich <span class="verb-red">stelle</span> die Flasche <span class="verb-red">auf</span>.',
      ruSentence: "Я ставлю бутылку.",
    },
    back: {
      de: "umwerfen",
      ru: "опрокидывать / ронять",
      deSentence:
        'Ich <span class="verb-red">werfe</span> die Flasche <span class="verb-red">um</span>.',
      ruSentence: "Я опрокидываю бутылку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hinzufügen",
      ru: "добавлять",
      deSentence:
        'Ich <span class="verb-red">füge</span> einen Namen <span class="verb-red">hinzu</span>.',
      ruSentence: "Я добавляю имя.",
    },
    back: {
      de: "entfernen",
      ru: "удалять / убирать",
      deSentence: 'Ich <span class="verb-red">entferne</span> den Namen.',
      ruSentence: "Я удаляю имя.",
    },
  },
  {
    level: "A2",
    front: {
      de: "reinigen",
      ru: "чистить / очищать",
      deSentence: 'Ich <span class="verb-red">reinige</span> meine Schuhe.',
      ruSentence: "Я чищу свою обувь.",
    },
    back: {
      de: "verschmutzen",
      ru: "пачкать / загрязнять",
      deSentence:
        'Der Schlamm <span class="verb-red">verschmutzt</span> meine Schuhe.',
      ruSentence: "Грязь пачкает мою обувь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "trocknen",
      ru: "сушить",
      deSentence: 'Ich <span class="verb-red">trockne</span> das Tuch.',
      ruSentence: "Я сушу ткань.",
    },
    back: {
      de: "befeuchten",
      ru: "увлажнять / смачивать",
      deSentence: 'Ich <span class="verb-red">befeuchte</span> das Tuch.',
      ruSentence: "Я смачиваю ткань.",
    },
  },
  {
    level: "A2",
    front: {
      de: "erwärmen",
      ru: "нагревать / разогревать",
      deSentence: 'Ich <span class="verb-red">erwärme</span> die Suppe.',
      ruSentence: "Я разогреваю суп.",
    },
    back: {
      de: "abkühlen",
      ru: "остужать / охлаждать",
      deSentence:
        'Ich <span class="verb-red">kühle</span> die Suppe <span class="verb-red">ab</span>.',
      ruSentence: "Я остужаю суп.",
    },
  },
  {
    level: "A2",
    front: {
      de: "wachsen",
      ru: "расти",
      deSentence: 'Die Firma <span class="verb-red">wächst</span>.',
      ruSentence: "Фирма растёт.",
    },
    back: {
      de: "schrumpfen",
      ru: "сокращаться / уменьшаться",
      deSentence: 'Die Firma <span class="verb-red">schrumpft</span>.',
      ruSentence: "Фирма сокращается.",
    },
  },
  {
    level: "A2",
    front: {
      de: "erhöhen",
      ru: "повышать",
      deSentence: 'Ich <span class="verb-red">erhöhe</span> die Temperatur.',
      ruSentence: "Я повышаю температуру.",
    },
    back: {
      de: "senken",
      ru: "понижать / снижать",
      deSentence: 'Ich <span class="verb-red">senke</span> die Temperatur.',
      ruSentence: "Я понижаю температуру.",
    },
  },
  {
    level: "A2",
    front: {
      de: "vergrößern",
      ru: "увеличивать",
      deSentence: 'Ich <span class="verb-red">vergrößere</span> das Foto.',
      ruSentence: "Я увеличиваю фото.",
    },
    back: {
      de: "verkleinern",
      ru: "уменьшать",
      deSentence: 'Ich <span class="verb-red">verkleinere</span> das Foto.',
      ruSentence: "Я уменьшаю фото.",
    },
  },
  {
    level: "A2",
    front: {
      de: "verlängern",
      ru: "удлинять / продлевать",
      deSentence: 'Wir <span class="verb-red">verlängern</span> die Pause.',
      ruSentence: "Мы продлеваем перерыв.",
    },
    back: {
      de: "verkürzen",
      ru: "укорачивать / сокращать",
      deSentence: 'Wir <span class="verb-red">verkürzen</span> die Pause.',
      ruSentence: "Мы сокращаем перерыв.",
    },
  },
  {
    level: "A2",
    front: {
      de: "stärken",
      ru: "укреплять / усиливать",
      deSentence: 'Sport <span class="verb-red">stärkt</span> die Muskeln.',
      ruSentence: "Спорт укрепляет мышцы.",
    },
    back: {
      de: "schwächen",
      ru: "ослаблять",
      deSentence:
        'Bewegungsmangel <span class="verb-red">schwächt</span> die Muskeln.',
      ruSentence: "Недостаток движения ослабляет мышцы.",
    },
  },
  {
    level: "A2",
    front: {
      de: "strecken",
      ru: "вытягивать / разгибать",
      deSentence: 'Ich <span class="verb-red">strecke</span> den Arm.',
      ruSentence: "Я вытягиваю руку.",
    },
    back: {
      de: "beugen",
      ru: "сгибать",
      deSentence: 'Ich <span class="verb-red">beuge</span> den Arm.',
      ruSentence: "Я сгибаю руку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "verbinden",
      ru: "соединять",
      deSentence: 'Ich <span class="verb-red">verbinde</span> die Kabel.',
      ruSentence: "Я соединяю кабели.",
    },
    back: {
      de: "trennen",
      ru: "разъединять / разделять",
      deSentence: 'Ich <span class="verb-red">trennen</span> die Kabel.',
      ruSentence: "Я разъединяю кабели.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hineinlegen",
      ru: "класть внутрь",
      deSentence:
        'Ich <span class="verb-red">lege</span> das Buch in die Tasche <span class="verb-red">hinein</span>.',
      ruSentence: "Я кладу книгу в сумку.",
    },
    back: {
      de: "herausholen",
      ru: "доставать оттуда",
      deSentence:
        'Ich <span class="verb-red">hole</span> das Buch aus der Tasche <span class="verb-red">heraus</span>.',
      ruSentence: "Я достаю книгу из сумки.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einsammeln",
      ru: "собирать",
      deSentence:
        'Die Lehrerin <span class="verb-red">sammelt</span> die Blätter <span class="verb-red">ein</span>.',
      ruSentence: "Учительница собирает листы.",
    },
    back: {
      de: "austeilen",
      ru: "раздавать",
      deSentence:
        'Die Lehrerin <span class="verb-red">teilt</span> die Blätter <span class="verb-red">aus</span>.',
      ruSentence: "Учительница раздаёт листы.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einzahlen",
      ru: "вносить (деньги на счёт)",
      deSentence:
        'Ich <span class="verb-red">zahle</span> 100 € <span class="verb-red">ein</span>.',
      ruSentence: "Я вношу 100 евро.",
    },
    back: {
      de: "abheben",
      ru: "снимать (деньги со счёта)",
      deSentence:
        'Ich <span class="verb-red">hebe</span> 100 € <span class="verb-red">ab</span>.',
      ruSentence: "Я снимаю 100 евро.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einnehmen",
      ru: "получать доход / выручку",
      deSentence:
        'Der Laden <span class="verb-red">nimmt</span> Geld <span class="verb-red">ein</span>.',
      ruSentence: "Магазин получает выручку.",
    },
    back: {
      de: "ausgeben",
      ru: "расходовать / тратить",
      deSentence:
        'Der Laden <span class="verb-red">gibt</span> Geld <span class="verb-red">aus</span>.',
      ruSentence: "Магазин расходует деньги.",
    },
  },
  {
    level: "A2",
    front: {
      de: "belohnen",
      ru: "награждать / поощрять",
      deSentence: 'Die Eltern <span class="verb-red">belohnen</span> das Kind.',
      ruSentence: "Родители поощряют ребёнка.",
    },
    back: {
      de: "bestrafen",
      ru: "наказывать",
      deSentence:
        'Die Eltern <span class="verb-red">bestrafen</span> das Kind.',
      ruSentence: "Родители наказывают ребёнка.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schützen",
      ru: "защищать",
      deSentence: 'Der Helm <span class="verb-red">schützt</span> mich.',
      ruSentence: "Шлем защищает меня.",
    },
    back: {
      de: "gefährden",
      ru: "подвергать опасности",
      deSentence: 'Ohne Helm <span class="verb-red">gefährde</span> ich mich.',
      ruSentence: "Без шлема я подвергаю себя опасности.",
    },
  },
  {
    level: "A2",
    front: {
      de: "verdoppeln",
      ru: "удваивать",
      deSentence: 'Ich <span class="verb-red">verdopple</span> die Menge.',
      ruSentence: "Я удваиваю количество.",
    },
    back: {
      de: "halbieren",
      ru: "делить пополам / уменьшать вдвое",
      deSentence: 'Ich <span class="verb-red">halbiere</span> die Menge.',
      ruSentence: "Я уменьшаю количество вдвое.",
    },
  },
  {
    level: "A2",
    front: {
      de: "addieren",
      ru: "складывать / прибавлять",
      deSentence: 'Ich <span class="verb-red">addiere</span> fünf zur Summe.',
      ruSentence: "Я прибавляю пять к сумме.",
    },
    back: {
      de: "subtrahieren",
      ru: "вычитать",
      deSentence:
        'Ich <span class="verb-red">subtrahiere</span> fünf von der Summe.',
      ruSentence: "Я вычитаю пять из суммы.",
    },
  },
  {
    level: "A2",
    front: {
      de: "multiplizieren",
      ru: "умножать",
      deSentence:
        'Ich <span class="verb-red">multipliziere</span> die Zahl mit zwei.',
      ruSentence: "Я умножаю число на два.",
    },
    back: {
      de: "dividieren",
      ru: "делить",
      deSentence:
        'Ich <span class="verb-red">dividiere</span> die Zahl durch 2.',
      ruSentence: "Я делю число на 2.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einloggen",
      ru: "входить в аккаунт",
      deSentence:
        'Ich <span class="verb-red">logge</span> mich <span class="verb-red">ein</span>.',
      ruSentence: "Я вхожу в систему.",
    },
    back: {
      de: "ausloggen",
      ru: "выходить из аккаунта",
      deSentence:
        'Ich <span class="verb-red">logge</span> mich <span class="verb-red">aus</span>.',
      ruSentence: "Я выхожу из системы.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aktivieren",
      ru: "активировать / включать",
      deSentence: 'Ich <span class="verb-red">aktiviere</span> die Funktion.',
      ruSentence: "Я активирую функцию.",
    },
    back: {
      de: "deaktivieren",
      ru: "деактивировать / отключать",
      deSentence: 'Ich <span class="verb-red">deaktiviere</span> die Funktion.',
      ruSentence: "Я отключаю функцию.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hochladen",
      ru: "загружать (в сеть)",
      deSentence:
        'Ich <span class="verb-red">lade</span> das Video <span class="verb-red">hoch</span>.',
      ruSentence: "Я загружаю видео.",
    },
    back: {
      de: "herunterladen",
      ru: "скачивать",
      deSentence:
        'Ich <span class="verb-red">lade</span> das Video <span class="verb-red">herunter</span>.',
      ruSentence: "Я скачиваю видео.",
    },
  },
  {
    level: "A2",
    front: {
      de: "eintragen",
      ru: "вносить в список",
      deSentence:
        'Ich <span class="verb-red">trage</span> mich in die Liste <span class="verb-red">ein</span>.',
      ruSentence: "Я вношу себя в список.",
    },
    back: {
      de: "austragen",
      ru: "вычёркивать / удалять из списка",
      deSentence:
        'Ich <span class="verb-red">trage</span> mich aus der Liste <span class="verb-red">aus</span>.',
      ruSentence: "Я вычёркиваю себя из списка.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sich bücken",
      ru: "наклоняться / нагибаться",
      deSentence: 'Ich <span class="verb-red">bücke</span> mich.',
      ruSentence: "Я наклоняюсь.",
    },
    back: {
      de: "sich aufrichten",
      ru: "выпрямляться",
      deSentence:
        'Ich <span class="verb-red">richte</span> mich <span class="verb-red">auf</span>.',
      ruSentence: "Я выпрямляюсь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "anreisen",
      ru: "приезжать / прибывать",
      deSentence:
        'Die Gäste <span class="verb-red">reisen</span> heute <span class="verb-red">an</span>.',
      ruSentence: "Гости приезжают сегодня.",
    },
    back: {
      de: "abreisen",
      ru: "уезжать / отбывать",
      deSentence:
        'Die Gäste <span class="verb-red">reisen</span> morgen <span class="verb-red">ab</span>.',
      ruSentence: "Гости уезжают завтра.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einziehen",
      ru: "въезжать (в жильё)",
      deSentence:
        'Wir <span class="verb-red">ziehen</span> in die Wohnung <span class="verb-red">ein</span>.',
      ruSentence: "Мы въезжаем в квартиру.",
    },
    back: {
      de: "ausziehen",
      ru: "съезжать / выезжать (из жилья)",
      deSentence:
        'Wir <span class="verb-red">ziehen</span> aus der Wohnung <span class="verb-red">aus</span>.',
      ruSentence: "Мы съезжаем из квартиры.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einparken",
      ru: "парковаться",
      deSentence:
        'Ich <span class="verb-red">parke</span> <span class="verb-red">ein</span>.',
      ruSentence: "Я паркуюсь.",
    },
    back: {
      de: "ausparken",
      ru: "выезжать с парковки",
      deSentence:
        'Ich <span class="verb-red">parke</span> <span class="verb-red">aus</span>.',
      ruSentence: "Я выезжаю с парковки.",
    },
  },
  {
    level: "A2",
    front: {
      de: "abheben",
      ru: "взлетать",
      deSentence:
        'Das Flugzeug <span class="verb-red">hebt</span> <span class="verb-red">ab</span>.',
      ruSentence: "Самолёт взлетает.",
    },
    back: {
      de: "landen",
      ru: "приземляться",
      deSentence: 'Das Flugzeug <span class="verb-red">landet</span>.',
      ruSentence: "Самолёт приземляется.",
    },
  },
  {
    level: "A2",
    front: {
      de: "auftauchen",
      ru: "всплывать / появляться",
      deSentence:
        'Der Taucher <span class="verb-red">taucht</span> <span class="verb-red">auf</span>.',
      ruSentence: "Водолаз всплывает.",
    },
    back: {
      de: "untertauchen",
      ru: "погружаться / нырять",
      deSentence:
        'Der Taucher <span class="verb-red">taucht</span> <span class="verb-red">unter</span>.',
      ruSentence: "Водолаз погружается.",
    },
  },
  {
    level: "B1",
    front: {
      de: "verriegeln",
      ru: "запирать на засов",
      deSentence: 'Ich <span class="verb-red">verriegle</span> die Tür.',
      ruSentence: "Я запираю дверь на засов.",
    },
    back: {
      de: "entriegeln",
      ru: "отпирать засов",
      deSentence: 'Ich <span class="verb-red">entriegle</span> die Tür.',
      ruSentence: "Я отпираю дверь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufschrauben",
      ru: "откручивать",
      deSentence:
        'Ich <span class="verb-red">schraube</span> die Flasche <span class="verb-red">auf</span>.',
      ruSentence: "Я откручиваю крышку бутылки.",
    },
    back: {
      de: "zuschrauben",
      ru: "закручивать",
      deSentence:
        'Ich <span class="verb-red">schraube</span> die Flasche <span class="verb-red">zu</span>.',
      ruSentence: "Я закручиваю крышку бутылки.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einwickeln",
      ru: "заворачивать / укутывать",
      deSentence:
        'Ich <span class="verb-red">wickle</span> das Paket <span class="verb-red">ein</span>.',
      ruSentence: "Я заворачиваю посылку.",
    },
    back: {
      de: "auswickeln",
      ru: "разворачивать",
      deSentence:
        'Ich <span class="verb-red">wickle</span> das Paket <span class="verb-red">aus</span>.',
      ruSentence: "Я разворачиваю посылку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einrollen",
      ru: "сворачивать в рулон",
      deSentence:
        'Ich <span class="verb-red">rolle</span> den Teppich <span class="verb-red">ein</span>.',
      ruSentence: "Я сворачиваю ковёр.",
    },
    back: {
      de: "ausrollen",
      ru: "раскатывать / разворачивать",
      deSentence:
        'Ich <span class="verb-red">rolle</span> den Teppich <span class="verb-red">aus</span>.',
      ruSentence: "Я раскатываю ковёр.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufwickeln",
      ru: "наматывать",
      deSentence:
        'Ich <span class="verb-red">wickle</span> das Kabel <span class="verb-red">auf</span>.',
      ruSentence: "Я наматываю кабель.",
    },
    back: {
      de: "abwickeln",
      ru: "разматывать",
      deSentence:
        'Ich <span class="verb-red">wickle</span> das Kabel <span class="verb-red">ab</span>.',
      ruSentence: "Я разматываю кабель.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zusammenfalten",
      ru: "складывать (лист/карту)",
      deSentence: 'Ich <span class="verb-red">falte</span> die Karte zusammen.',
      ruSentence: "Я складываю карту.",
    },
    back: {
      de: "auseinanderfalten",
      ru: "разворачивать / раскладывать",
      deSentence:
        'Ich <span class="verb-red">falte</span> die Karte auseinander.',
      ruSentence: "Я разворачиваю карту.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zusammenklappen",
      ru: "складывать (стул)",
      deSentence:
        'Ich <span class="verb-red">klappe</span> den Stuhl zusammen.',
      ruSentence: "Я складываю стул.",
    },
    back: {
      de: "auseinanderklappen",
      ru: "раскладывать (стул)",
      deSentence:
        'Ich <span class="verb-red">klappe</span> den Stuhl auseinander.',
      ruSentence: "Я раскладываю стул.",
    },
  },
  {
    level: "A2",
    front: {
      de: "festziehen",
      ru: "затягивать туже",
      deSentence: 'Ich <span class="verb-red">ziehe</span> die Schraube fest.',
      ruSentence: "Я затягиваю винт.",
    },
    back: {
      de: "lockern",
      ru: "ослаблять / раскручивать",
      deSentence: 'Ich <span class="verb-red">lockere</span> die Schraube.',
      ruSentence: "Я ослабляю винт.",
    },
  },
  {
    level: "B1",
    front: {
      de: "festschrauben",
      ru: "прикручивать намертво",
      deSentence: 'Ich <span class="verb-red">schraube</span> die Mutter fest.',
      ruSentence: "Я закручиваю гайку.",
    },
    back: {
      de: "losschrauben",
      ru: "откручивать",
      deSentence: 'Ich <span class="verb-red">schraube</span> die Mutter los.',
      ruSentence: "Я откручиваю гайку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "festkleben",
      ru: "приклеивать",
      deSentence: 'Ich <span class="verb-red">klebe</span> das Etikett fest.',
      ruSentence: "Я приклеиваю этикетку.",
    },
    back: {
      de: "ablösen",
      ru: "отклеивать / снимать",
      deSentence:
        'Ich <span class="verb-red">löse</span> das Etikett <span class="verb-red">ab</span>.',
      ruSentence: "Я отклеиваю этикетку.",
    },
  },
  {
    level: "B1",
    front: {
      de: "verbreitern",
      ru: "расширять",
      deSentence:
        'Die Stadt <span class="verb-red">verbreitert</span> die Straße.',
      ruSentence: "Город расширяет улицу.",
    },
    back: {
      de: "verengen",
      ru: "сужать",
      deSentence: 'Die Stadt <span class="verb-red">verengt</span> die Straße.',
      ruSentence: "Город сужает улицу.",
    },
  },
  {
    level: "A2",
    front: {
      de: "verbessern",
      ru: "улучшать",
      deSentence:
        'Gutes Licht <span class="verb-red">verbessert</span> die Bildqualität.',
      ruSentence: "Хороший свет улучшает качество изображения.",
    },
    back: {
      de: "verschlechtern",
      ru: "ухудшать",
      deSentence:
        'Schlechtes Licht <span class="verb-red">verschlechtert</span> die Bildqualität.',
      ruSentence: "Плохой свет ухудшает качество изображения.",
    },
  },
  {
    level: "A2",
    front: {
      de: "erleichtern",
      ru: "облегчать",
      deSentence:
        'Die Hilfe <span class="verb-red">erleichtert</span> die Arbeit.',
      ruSentence: "Помощь облегчает работу.",
    },
    back: {
      de: "erschweren",
      ru: "затруднять / усложнять",
      deSentence:
        'Der Lärm <span class="verb-red">erschwert</span> die Arbeit.',
      ruSentence: "Шум затрудняет работу.",
    },
  },
  {
    level: "A2",
    front: {
      de: "verstärken",
      ru: "усиливать",
      deSentence: 'Ich <span class="verb-red">verstärke</span> das Signal.',
      ruSentence: "Я усиливаю сигнал.",
    },
    back: {
      de: "abschwächen",
      ru: "ослаблять",
      deSentence:
        'Ich <span class="verb-red">schwäche</span> das Signal <span class="verb-red">ab</span>.',
      ruSentence: "Я ослабляю сигнал.",
    },
  },
  {
    level: "A2",
    front: {
      de: "anspannen",
      ru: "напрягать",
      deSentence:
        'Ich <span class="verb-red">spanne</span> die Muskeln <span class="verb-red">an</span>.',
      ruSentence: "Я напрягаю мышцы.",
    },
    back: {
      de: "entspannen",
      ru: "расслаблять",
      deSentence: 'Ich <span class="verb-red">entspanne</span> die Muskeln.',
      ruSentence: "Я расслабляю мышцы.",
    },
  },
  {
    level: "B1",
    front: {
      de: "belasten",
      ru: "нагружать",
      deSentence: 'Ich <span class="verb-red">belaste</span> meinen Rücken.',
      ruSentence: "Я нагружаю спину.",
    },
    back: {
      de: "entlasten",
      ru: "разгружать / снимать нагрузку",
      deSentence: 'Ich <span class="verb-red">entlaste</span> meinen Rücken.',
      ruSentence: "Я разгружаю спину.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sich vorbeugen",
      ru: "наклоняться вперёд",
      deSentence: 'Ich <span class="verb-red">beuge</span> mich vor.',
      ruSentence: "Я наклоняюсь вперёд.",
    },
    back: {
      de: "sich zurücklehnen",
      ru: "откидываться назад",
      deSentence: 'Ich <span class="verb-red">lehne</span> mich zurück.',
      ruSentence: "Я откидываюсь назад.",
    },
  },
  {
    level: "B1",
    front: {
      de: "aufhellen",
      ru: "осветлять",
      deSentence:
        'Ich <span class="verb-red">helle</span> das Foto <span class="verb-red">auf</span>.',
      ruSentence: "Я осветляю фото.",
    },
    back: {
      de: "abdunkeln",
      ru: "затемнять",
      deSentence:
        'Ich <span class="verb-red">dunkle</span> das Foto <span class="verb-red">ab</span>.',
      ruSentence: "Я затемняю фото.",
    },
  },
  {
    level: "B1",
    front: {
      de: "aufblenden",
      ru: "включать дальний свет",
      deSentence:
        'Der Fahrer <span class="verb-red">blendet</span> <span class="verb-red">auf</span>.',
      ruSentence: "Водитель включает дальний свет.",
    },
    back: {
      de: "abblenden",
      ru: "переключать на ближний свет",
      deSentence:
        'Der Fahrer <span class="verb-red">blendet</span> <span class="verb-red">ab</span>.',
      ruSentence: "Водитель переключает на ближний свет.",
    },
  },
  {
    level: "B1",
    front: {
      de: "anschwellen",
      ru: "опухать / раздуваться",
      deSentence:
        'Die Hand <span class="verb-red">schwillt</span> <span class="verb-red">an</span>.',
      ruSentence: "Рука опухает.",
    },
    back: {
      de: "abschwellen",
      ru: "спадать (об отёке/опухоли)",
      deSentence:
        'Die Hand <span class="verb-red">schwillt</span> <span class="verb-red">ab</span>.',
      ruSentence: "Отёк на руке спадает.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufbauen",
      ru: "устанавливать / собирать",
      deSentence:
        'Wir <span class="verb-red">bauen</span> das Zelt <span class="verb-red">auf</span>.',
      ruSentence: "Мы ставим палатку.",
    },
    back: {
      de: "abbauen",
      ru: "разбирать / снимать",
      deSentence:
        'Wir <span class="verb-red">bauen</span> das Zelt <span class="verb-red">ab</span>.',
      ruSentence: "Мы разбираем палатку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zusammenbauen",
      ru: "собирать (мебель/конструкцию)",
      deSentence: 'Ich <span class="verb-red">baue</span> das Regal zusammen.',
      ruSentence: "Я собираю стеллаж.",
    },
    back: {
      de: "zerlegen",
      ru: "разбирать на детали",
      deSentence: 'Ich <span class="verb-red">zerlege</span> das Regal.',
      ruSentence: "Я разбираю стеллаж.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einbauen",
      ru: "встраивать / устанавливать внутрь",
      deSentence:
        'Ich <span class="verb-red">baue</span> den Motor <span class="verb-red">ein</span>.',
      ruSentence: "Я устанавливаю двигатель.",
    },
    back: {
      de: "ausbauen",
      ru: "демонтировать / вынимать",
      deSentence:
        'Ich <span class="verb-red">baue</span> den Motor <span class="verb-red">aus</span>.',
      ruSentence: "Я снимаю двигатель.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zerreißen",
      ru: "разрывать",
      deSentence: 'Ich <span class="verb-red">zerreiße</span> das Papier.',
      ruSentence: "Я разрываю бумагу.",
    },
    back: {
      de: "zusammenkleben",
      ru: "склеивать",
      deSentence:
        'Ich <span class="verb-red">klebe</span> das Papier wieder zusammen.',
      ruSentence: "Я склеиваю бумагу обратно.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einräumen",
      ru: "расставлять внутрь (шкафа)",
      deSentence:
        'Ich <span class="verb-red">räume</span> den Schrank <span class="verb-red">ein</span>.',
      ruSentence: "Я раскладываю вещи в шкаф.",
    },
    back: {
      de: "ausräumen",
      ru: "вынимать / освобождать (шкаф)",
      deSentence:
        'Ich <span class="verb-red">räume</span> den Schrank <span class="verb-red">aus</span>.',
      ruSentence: "Я вынимаю вещи из шкафа.",
    },
  },
  {
    level: "A2",
    front: {
      de: "beladen",
      ru: "грузить / нагружать",
      deSentence: 'Wir <span class="verb-red">beladen</span> den LKW.',
      ruSentence: "Мы грузим грузовик.",
    },
    back: {
      de: "entladen",
      ru: "разгружать",
      deSentence: 'Wir <span class="verb-red">entladen</span> den LKW.',
      ruSentence: "Мы разгружаем грузовик.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einladen",
      ru: "загружать (ящики/вещи)",
      deSentence:
        'Ich <span class="verb-red">lade</span> die Kisten <span class="verb-red">ein</span>.',
      ruSentence: "Я загружаю ящики.",
    },
    back: {
      de: "ausladen",
      ru: "выгружать",
      deSentence:
        'Ich <span class="verb-red">lade</span> die Kisten <span class="verb-red">aus</span>.',
      ruSentence: "Я выгружаю ящики.",
    },
  },
  {
    level: "B1",
    front: {
      de: "montieren",
      ru: "монтировать / собирать",
      deSentence: 'Ich <span class="verb-red">montiere</span> das Regal.',
      ruSentence: "Я монтирую стеллаж.",
    },
    back: {
      de: "demontieren",
      ru: "демонтировать / разбирать",
      deSentence: 'Ich <span class="verb-red">demontiere</span> das Regal.',
      ruSentence: "Я демонтирую стеллаж.",
    },
  },
  {
    level: "B1",
    front: {
      de: "einlagern",
      ru: "помещать на склад",
      deSentence:
        'Der Mitarbeiter <span class="verb-red">lagert</span> die Ware <span class="verb-red">ein</span>.',
      ruSentence: "Сотрудник складирует товар.",
    },
    back: {
      de: "auslagern",
      ru: "вывозить со склада / передавать вовне",
      deSentence:
        'Der Mitarbeiter <span class="verb-red">lagert</span> die Ware <span class="verb-red">aus</span>.',
      ruSentence: "Сотрудник вывозит товар со склада.",
    },
  },
  {
    level: "B1",
    front: {
      de: "hineinschütten",
      ru: "сыпать / лить внутрь",
      deSentence:
        'Ich <span class="verb-red">schütte</span> Wasser in den Eimer <span class="verb-red">hinein</span>.',
      ruSentence: "Я наливаю воду в ведро.",
    },
    back: {
      de: "herausschütten",
      ru: "выливать / высыпать наружу",
      deSentence:
        'Ich <span class="verb-red">schütte</span> Wasser aus dem Eimer <span class="verb-red">heraus</span>.',
      ruSentence: "Я выливаю воду из ведра.",
    },
  },
  {
    level: "A2",
    front: {
      de: "verknoten",
      ru: "завязывать узлом",
      deSentence: 'Ich <span class="verb-red">verknote</span> die Schnur.',
      ruSentence: "Я завязываю шнур узлом.",
    },
    back: {
      de: "entknoten",
      ru: "развязывать узел",
      deSentence: 'Ich <span class="verb-red">entknote</span> die Schnur.',
      ruSentence: "Я развязываю шнур.",
    },
  },
  {
    level: "A2",
    front: {
      de: "glätten",
      ru: "разглаживать",
      deSentence: 'Ich <span class="verb-red">glätte</span> das Papier.',
      ruSentence: "Я разглаживаю бумагу.",
    },
    back: {
      de: "zerknittern",
      ru: "сминать / мять",
      deSentence: 'Ich <span class="verb-red">zerknittere</span> das Papier.',
      ruSentence: "Я мну бумагу.",
    },
  },
  {
    level: "A2",
    front: {
      de: "biegen",
      ru: "гнуть / сгибать",
      deSentence: 'Ich <span class="verb-red">biege</span> den Draht.',
      ruSentence: "Я гну проволоку.",
    },
    back: {
      de: "begradigen",
      ru: "выпрямлять",
      deSentence: 'Ich <span class="verb-red">begradige</span> den Draht.',
      ruSentence: "Я выпрямляю проволоку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufpumpen",
      ru: "накачивать (воздухом)",
      deSentence:
        'Ich <span class="verb-red">pumpe</span> den Reifen <span class="verb-red">auf</span>.',
      ruSentence: "Я накачиваю шину.",
    },
    back: {
      de: "ablassen",
      ru: "спускать (воздух)",
      deSentence:
        'Ich <span class="verb-red">lasse</span> Luft aus dem Reifen <span class="verb-red">ab</span>.',
      ruSentence: "Я спускаю воздух из шины.",
    },
  },
  {
    level: "B1",
    front: {
      de: "hineinpumpen",
      ru: "закачивать внутрь",
      deSentence:
        'Ich <span class="verb-red">pumpe</span> Wasser in den Tank <span class="verb-red">hinein</span>.',
      ruSentence: "Я закачиваю воду в бак.",
    },
    back: {
      de: "herauspumpen",
      ru: "откачивать наружу",
      deSentence:
        'Ich <span class="verb-red">pumpe</span> Wasser aus dem Tank <span class="verb-red">heraus</span>.',
      ruSentence: "Я откачиваю воду из бака.",
    },
  },
  {
    level: "A2",
    front: {
      de: "eingraben",
      ru: "закапывать",
      deSentence:
        'Ich <span class="verb-red">grabe</span> die Kiste <span class="verb-red">ein</span>.',
      ruSentence: "Я закапываю ящик.",
    },
    back: {
      de: "ausgraben",
      ru: "выкапывать",
      deSentence:
        'Ich <span class="verb-red">grabe</span> die Kiste <span class="verb-red">aus</span>.',
      ruSentence: "Я выкапываю ящик.",
    },
  },
  {
    level: "B1",
    front: {
      de: "zuschütten",
      ru: "засыпать (яму)",
      deSentence:
        'Ich <span class="verb-red">schütte</span> die Grube <span class="verb-red">zu</span>.',
      ruSentence: "Я засыпаю яму.",
    },
    back: {
      de: "freilegen",
      ru: "откапывать / обнажать",
      deSentence:
        'Ich <span class="verb-red">lege</span> die Grube wieder frei.',
      ruSentence: "Я снова откапываю яму.",
    },
  },
  {
    level: "B1",
    front: {
      de: "aufschütten",
      ru: "насыпать (кучу/насыпь)",
      deSentence:
        'Wir <span class="verb-red">schütten</span> einen Sandhaufen <span class="verb-red">auf</span>.',
      ruSentence: "Мы насыпаем кучу песка.",
    },
    back: {
      de: "abtragen",
      ru: "срывать / убирать насыпь",
      deSentence:
        'Wir <span class="verb-red">tragen</span> den Sandhaufen <span class="verb-red">ab</span>.',
      ruSentence: "Мы убираем кучу песка.",
    },
  },
  {
    level: "B1",
    front: {
      de: "abbuchen",
      ru: "списывать (со счёта)",
      deSentence:
        'Die Bank <span class="verb-red">bucht</span> 50 € von meinem Konto <span class="verb-red">ab</span>.',
      ruSentence: "Банк списывает 50 евро с моего счёта.",
    },
    back: {
      de: "gutschreiben",
      ru: "зачислять (на счёт)",
      deSentence:
        'Die Bank <span class="verb-red">schreibt</span> meinem Konto 50 € <span class="verb-red">gut</span>.',
      ruSentence: "Банк зачисляет 50 евро на мой счёт.",
    },
  },
  {
    level: "B1",
    front: {
      de: "einbehalten",
      ru: "удерживать (залог)",
      deSentence:
        'Der Vermieter <span class="verb-red">behält</span> die Kaution <span class="verb-red">ein</span>.',
      ruSentence: "Арендодатель удерживает залог.",
    },
    back: {
      de: "erstatten",
      ru: "возмещать / возвращать (средства)",
      deSentence:
        'Der Vermieter <span class="verb-red">erstattet</span> die Kaution.',
      ruSentence: "Арендодатель возвращает залог.",
    },
  },
  {
    level: "B1",
    front: {
      de: "genehmigen",
      ru: "одобрять / разрешать",
      deSentence: 'Die Stadt <span class="verb-red">genehmigt</span> das Fest.',
      ruSentence: "Город разрешает праздник.",
    },
    back: {
      de: "untersagen",
      ru: "запрещать",
      deSentence: 'Die Stadt <span class="verb-red">untersagt</span> das Fest.',
      ruSentence: "Город запрещает праздник.",
    },
  },
  {
    level: "B1",
    front: {
      de: "einführen",
      ru: "вводить (правило)",
      deSentence:
        'Wir <span class="verb-red">führen</span> die Regel <span class="verb-red">ein</span>.',
      ruSentence: "Мы вводим правило.",
    },
    back: {
      de: "abschaffen",
      ru: "отменять / упразднять",
      deSentence:
        'Wir <span class="verb-red">schaffen</span> die Regel <span class="verb-red">ab</span>.',
      ruSentence: "Мы отменяем правило.",
    },
  },
  {
    level: "B1",
    front: {
      de: "gründen",
      ru: "основывать / учреждать",
      deSentence: 'Sie <span class="verb-red">gründen</span> einen Verein.',
      ruSentence: "Они основывают объединение.",
    },
    back: {
      de: "auflösen",
      ru: "распускать / ликвидировать",
      deSentence:
        'Sie <span class="verb-red">lösen</span> den Verein <span class="verb-red">auf</span>.',
      ruSentence: "Они распускают объединение.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einstellen",
      ru: "принимать на работу",
      deSentence:
        'Die Firma <span class="verb-red">stellt</span> ihn <span class="verb-red">ein</span>.',
      ruSentence: "Фирма принимает его на работу.",
    },
    back: {
      de: "entlassen",
      ru: "увольнять",
      deSentence: 'Die Firma <span class="verb-red">entlässt</span> ihn.',
      ruSentence: "Фирма увольняет его.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufnehmen",
      ru: "принимать (в общество/клуб)",
      deSentence:
        'Der Verein <span class="verb-red">nimmt</span> ihn <span class="verb-red">auf</span>.',
      ruSentence: "Клуб принимает его.",
    },
    back: {
      de: "ausschließen",
      ru: "исключать",
      deSentence:
        'Der Verein <span class="verb-red">schließt</span> ihn <span class="verb-red">aus</span>.',
      ruSentence: "Клуб исключает его.",
    },
  },
  {
    level: "A2",
    front: {
      de: "beitreten",
      ru: "вступать (в организацию)",
      deSentence:
        'Ich <span class="verb-red">trete</span> dem Verein <span class="verb-red">bei</span>.',
      ruSentence: "Я вступаю в клуб.",
    },
    back: {
      de: "austreten",
      ru: "выходить (из организации)",
      deSentence:
        'Ich <span class="verb-red">trete</span> aus dem Verein <span class="verb-red">aus</span>.',
      ruSentence: "Я выхожу из клуба.",
    },
  },
  {
    level: "B1",
    front: {
      de: "bejahen",
      ru: "отвечать утвердительно",
      deSentence: 'Sie <span class="verb-red">bejaht</span> die Frage.',
      ruSentence: "Она отвечает на вопрос утвердительно.",
    },
    back: {
      de: "verneinen",
      ru: "отвечать отрицательно",
      deSentence: 'Sie <span class="verb-red">verneint</span> die Frage.',
      ruSentence: "Она отвечает на вопрос отрицательно.",
    },
  },
  {
    level: "A2",
    front: {
      de: "vertrauen",
      ru: "доверять",
      deSentence: 'Ich <span class="verb-red">vertraue</span> ihm.',
      ruSentence: "Я ему доверяю.",
    },
    back: {
      de: "misstrauen",
      ru: "не доверять",
      deSentence: 'Ich <span class="verb-red">misstraue</span> ihm.',
      ruSentence: "Я ему не доверяю.",
    },
  },
  {
    level: "A2",
    front: {
      de: "respektieren",
      ru: "уважать / соблюдать",
      deSentence: 'Er <span class="verb-red">respektiert</span> die Regeln.',
      ruSentence: "Он соблюдает правила.",
    },
    back: {
      de: "missachten",
      ru: "не соблюдать / игнорировать",
      deSentence: 'Er <span class="verb-red">missachtet</span> die Regeln.',
      ruSentence: "Он игнорирует правила.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zugeben",
      ru: "признавать (вину/факт)",
      deSentence:
        'Er <span class="verb-red">gibt</span> die Tat <span class="verb-red">zu</span>.',
      ruSentence: "Он признаёт содеянное.",
    },
    back: {
      de: "leugnen",
      ru: "отрицать",
      deSentence: 'Er <span class="verb-red">leugnet</span> die Tat.',
      ruSentence: "Он отрицает содеянное.",
    },
  },
  {
    level: "B1",
    front: {
      de: "beweisen",
      ru: "доказывать",
      deSentence:
        'Die Rechnung <span class="verb-red">beweist</span> die Aussage.',
      ruSentence: "Расчёт доказывает утверждение.",
    },
    back: {
      de: "widerlegen",
      ru: "опровергать",
      deSentence:
        'Ein Gegenbeispiel <span class="verb-red">widerlegt</span> die Aussage.',
      ruSentence: "Контрпример опровергает утверждение.",
    },
  },
  {
    level: "A2",
    front: {
      de: "bestätigen",
      ru: "подтверждать",
      deSentence:
        'Die Polizei <span class="verb-red">bestätigt</span> die Meldung.',
      ruSentence: "Полиция подтверждает сообщение.",
    },
    back: {
      de: "dementieren",
      ru: "опровергать (сообщение)",
      deSentence:
        'Die Polizei <span class="verb-red">dementiert</span> die Meldung.',
      ruSentence: "Полиция опровергает сообщение.",
    },
  },
  {
    level: "B1",
    front: {
      de: "aufdecken",
      ru: "раскрывать / разоблачать",
      deSentence:
        'Er <span class="verb-red">deckt</span> den Betrug <span class="verb-red">auf</span>.',
      ruSentence: "Он раскрывает обман.",
    },
    back: {
      de: "vertuschen",
      ru: "замалчивать / скрывать",
      deSentence: 'Er <span class="verb-red">vertuscht</span> den Betrug.',
      ruSentence: "Он скрывает обман.",
    },
  },
  {
    level: "A2",
    front: {
      de: "lernen",
      ru: "учиться / изучать",
      deSentence: 'Ich <span class="verb-red">lerne</span> Klavier spielen.',
      ruSentence: "Я учусь играть на пианино.",
    },
    back: {
      de: "verlernen",
      ru: "разучиваться / забывать навык",
      deSentence:
        'Ich <span class="verb-red">verlerne</span> das Klavier spielen.',
      ruSentence: "Я разучиваюсь играть на пианино.",
    },
  },
  {
    level: "A2",
    front: {
      de: "gelingen",
      ru: "удаваться",
      deSentence: 'Der Versuch <span class="verb-red">gelingt</span>.',
      ruSentence: "Попытка удаётся.",
    },
    back: {
      de: "misslingen",
      ru: "не удаваться / проваливаться",
      deSentence: 'Der Versuch <span class="verb-red">misslingt</span>.',
      ruSentence: "Попытка не удаётся.",
    },
  },
  {
    level: "A2",
    front: {
      de: "motivieren",
      ru: "мотивировать",
      deSentence:
        'Der Trainer <span class="verb-red">motiviert</span> das Team.',
      ruSentence: "Тренер мотивирует команду.",
    },
    back: {
      de: "demotivieren",
      ru: "демотивировать",
      deSentence:
        'Der Trainer <span class="verb-red">demotiviert</span> das Team.',
      ruSentence: "Тренер демотивирует команду.",
    },
  },
  {
    level: "A2",
    front: {
      de: "ermutigen",
      ru: "ободрять / воодушевлять",
      deSentence: 'Das Lob <span class="verb-red">ermutigt</span> ihn.',
      ruSentence: "Похвала ободряет его.",
    },
    back: {
      de: "entmutigen",
      ru: "обескураживать",
      deSentence: 'Die Kritik <span class="verb-red">entmutigt</span> ihn.',
      ruSentence: "Критика обескураживает его.",
    },
  },
  {
    level: "A2",
    front: {
      de: "beruhigen",
      ru: "успокаивать",
      deSentence: 'Die Musik <span class="verb-red">beruhigt</span> mich.',
      ruSentence: "Музыка успокаивает меня.",
    },
    back: {
      de: "aufregen",
      ru: "возбуждать / раздражать / волновать",
      deSentence:
        'Der Lärm <span class="verb-red">regt</span> mich <span class="verb-red">auf</span>.',
      ruSentence: "Шум раздражает меня.",
    },
  },
  {
    level: "B1",
    front: {
      de: "befördern",
      ru: "повышать (в должности)",
      deSentence: 'Die Firma <span class="verb-red">befördert</span> sie.',
      ruSentence: "Фирма повышает её в должности.",
    },
    back: {
      de: "degradieren",
      ru: "понижать (в должности)",
      deSentence: 'Die Firma <span class="verb-red">degradiert</span> sie.',
      ruSentence: "Фирма понижает её в должности.",
    },
  },
  {
    level: "B1",
    front: {
      de: "heiraten",
      ru: "жениться / выходить замуж",
      deSentence: 'Sie <span class="verb-red">heiraten</span>.',
      ruSentence: "Они женятся.",
    },
    back: {
      de: "sich scheiden lassen",
      ru: "разводиться",
      deSentence: 'Sie <span class="verb-red">lassen</span> sich scheiden.',
      ruSentence: "Они разводятся.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sich versöhnen",
      ru: "мириться",
      deSentence: 'Die Freunde <span class="verb-red">versöhnen</span> sich.',
      ruSentence: "Друзья мирятся.",
    },
    back: {
      de: "sich zerstreiten",
      ru: "ссориться",
      deSentence: 'Die Freunde <span class="verb-red">zerstreiten</span> sich.',
      ruSentence: "Друзья ссорятся.",
    },
  },
  {
    level: "B1",
    front: {
      de: "vereinen",
      ru: "объединять",
      deSentence: 'Der Erfolg <span class="verb-red">vereint</span> das Team.',
      ruSentence: "Успех объединяет команду.",
    },
    back: {
      de: "spalten",
      ru: "раскалывать / разделять",
      deSentence: 'Der Streit <span class="verb-red">spaltet</span> das Team.',
      ruSentence: "Спор раскалывает команду.",
    },
  },
  {
    level: "B1",
    front: {
      de: "fördern",
      ru: "способствовать / поддерживать",
      deSentence: 'Ruhe <span class="verb-red">fördert</span> das Lernen.',
      ruSentence: "Тишина способствует учёбе.",
    },
    back: {
      de: "behindern",
      ru: "мешать / препятствовать",
      deSentence: 'Lärm <span class="verb-red">behindert</span> das Lernen.',
      ruSentence: "Шум мешает учёбе.",
    },
  },
  {
    level: "A2",
    front: {
      de: "angreifen",
      ru: "атаковать / нападать",
      deSentence:
        'Die Mannschaft <span class="verb-red">greift</span> <span class="verb-red">an</span>.',
      ruSentence: "Команда атакует.",
    },
    back: {
      de: "sich verteidigen",
      ru: "защищаться / обороняться",
      deSentence:
        'Die Mannschaft <span class="verb-red">verteidigt</span> sich.',
      ruSentence: "Команда защищается.",
    },
  },
  {
    level: "A2",
    front: {
      de: "übertreiben",
      ru: "преувеличивать",
      deSentence: 'Er <span class="verb-red">übertreibt</span> die Gefahr.',
      ruSentence: "Он преувеличивает опасность.",
    },
    back: {
      de: "untertreiben",
      ru: "преуменьшать",
      deSentence: 'Er <span class="verb-red">untertreibt</span> die Gefahr.',
      ruSentence: "Он преуменьшает опасность.",
    },
  },
  {
    level: "A2",
    front: {
      de: "überschätzen",
      ru: "переоценивать",
      deSentence: 'Ich <span class="verb-red">überschätze</span> die Kosten.',
      ruSentence: "Я переоцениваю расходы.",
    },
    back: {
      de: "unterschätzen",
      ru: "недооценивать",
      deSentence: 'Ich <span class="verb-red">unterschätze</span> die Kosten.',
      ruSentence: "Я недооцениваю расходы.",
    },
  },
  {
    level: "B2",
    front: {
      de: "überfordern",
      ru: "перегружать (слишком сложно)",
      deSentence: 'Der Kurs <span class="verb-red">überfordert</span> mich.',
      ruSentence: "Курс для меня слишком сложен.",
    },
    back: {
      de: "unterfordern",
      ru: "недогружать (слишком легко)",
      deSentence: 'Der Kurs <span class="verb-red">unterfordert</span> mich.',
      ruSentence: "Курс для меня слишком лёгкий.",
    },
  },
  {
    level: "B2",
    front: {
      de: "überschreiten",
      ru: "превышать",
      deSentence:
        'Der Messwert <span class="verb-red">überschreitet</span> den Grenzwert.',
      ruSentence: "Показатель превышает предельное значение.",
    },
    back: {
      de: "unterschreiten",
      ru: "быть ниже (нормы/предела)",
      deSentence:
        'Der Messwert <span class="verb-red">unterschreitet</span> den Grenzwert.',
      ruSentence: "Показатель ниже предельного значения.",
    },
  },
  {
    level: "B2",
    front: {
      de: "verschärfen",
      ru: "ужесточать",
      deSentence:
        'Die Regierung <span class="verb-red">verschärft</span> die Regeln.',
      ruSentence: "Правительство ужесточает правила.",
    },
    back: {
      de: "lockern",
      ru: "смягчать / ослаблять",
      deSentence:
        'Die Regierung <span class="verb-red">lockert</span> die Regeln.',
      ruSentence: "Правительство смягчает правила.",
    },
  },
  {
    level: "A2",
    front: {
      de: "festnehmen",
      ru: "задерживать / арестовывать",
      deSentence:
        'Die Polizei <span class="verb-red">nimmt</span> ihn <span class="verb-red">fest</span>.',
      ruSentence: "Полиция задерживает его.",
    },
    back: {
      de: "freilassen",
      ru: "отпускать на свободу",
      deSentence: 'Die Polizei <span class="verb-red">lässt</span> ihn frei.',
      ruSentence: "Полиция отпускает его.",
    },
  },
  {
    level: "A2",
    front: {
      de: "installieren",
      ru: "устанавливать (ПО/приложение)",
      deSentence: 'Ich <span class="verb-red">installiere</span> die App.',
      ruSentence: "Я устанавливаю приложение.",
    },
    back: {
      de: "deinstallieren",
      ru: "удалять (приложение)",
      deSentence: 'Ich <span class="verb-red">deinstalliere</span> die App.',
      ruSentence: "Я удаляю приложение.",
    },
  },
  {
    level: "A2",
    front: {
      de: "vorspulen",
      ru: "перематывать вперёд",
      deSentence:
        'Ich <span class="verb-red">spule</span> das Video <span class="verb-red">vor</span>.',
      ruSentence: "Я перематываю видео вперёд.",
    },
    back: {
      de: "zurückspulen",
      ru: "перематывать назад",
      deSentence: 'Ich <span class="verb-red">spule</span> das Video zurück.',
      ruSentence: "Я перематываю видео назад.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hochfahren",
      ru: "загружать / запускать (систему)",
      deSentence:
        'Ich <span class="verb-red">fahre</span> den Computer <span class="verb-red">hoch</span>.',
      ruSentence: "Я включаю / загружаю компьютер.",
    },
    back: {
      de: "herunterfahren",
      ru: "выключать / завершать работу (системы)",
      deSentence:
        'Ich <span class="verb-red">fahre</span> den Computer <span class="verb-red">herunter</span>.',
      ruSentence: "Я выключаю компьютер.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einblenden",
      ru: "выводить на экран / показывать",
      deSentence:
        'Ich <span class="verb-red">blende</span> die Untertitel <span class="verb-red">ein</span>.',
      ruSentence: "Я включаю субтитры.",
    },
    back: {
      de: "ausblenden",
      ru: "скрывать с экрана",
      deSentence:
        'Ich <span class="verb-red">blende</span> die Untertitel <span class="verb-red">aus</span>.',
      ruSentence: "Я скрываю субтитры.",
    },
  },
  {
    level: "B2",
    front: {
      de: "veröffentlichen",
      ru: "публиковать",
      deSentence:
        'Die Firma <span class="verb-red">veröffentlicht</span> den Bericht.',
      ruSentence: "Фирма публикует отчёт.",
    },
    back: {
      de: "zurückhalten",
      ru: "удерживать / не публиковать",
      deSentence:
        'Die Firma <span class="verb-red">hält</span> den Bericht zurück.',
      ruSentence: "Фирма удерживает отчёт.",
    },
  },
  {
    level: "B2",
    front: {
      de: "beantragen",
      ru: "подавать заявление / запрашивать",
      deSentence: 'Ich <span class="verb-red">beantrage</span> ein Visum.',
      ruSentence: "Я запрашиваю визу.",
    },
    back: {
      de: "zurückziehen",
      ru: "отзывать (заявление)",
      deSentence: 'Ich <span class="verb-red">ziehe</span> den Antrag zurück.',
      ruSentence: "Я отзываю заявление.",
    },
  },
  {
    level: "B2",
    front: {
      de: "verhängen",
      ru: "накладывать (запрет/штраф)",
      deSentence:
        'Die Stadt <span class="verb-red">verhängt</span> das Verbot.',
      ruSentence: "Город вводит запрет.",
    },
    back: {
      de: "aufheben",
      ru: "отменять / снимать (запрет)",
      deSentence:
        'Die Stadt <span class="verb-red">hebt</span> das Verbot <span class="verb-red">auf</span>.',
      ruSentence: "Город отменяет запрет.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zunähen",
      ru: "зашивать",
      deSentence:
        'Ich <span class="verb-red">nähe</span> die Öffnung <span class="verb-red">zu</span>.',
      ruSentence: "Я зашиваю отверстие.",
    },
    back: {
      de: "auftrennen",
      ru: "распарывать",
      deSentence:
        'Ich <span class="verb-red">trenne</span> die Naht wieder <span class="verb-red">auf</span>.',
      ruSentence: "Я снова распарываю шов.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einreisen",
      ru: "въезжать (в страну)",
      deSentence:
        'Sie <span class="verb-red">reist</span> nach Deutschland <span class="verb-red">ein</span>.',
      ruSentence: "Она въезжает в Германию.",
    },
    back: {
      de: "ausreisen",
      ru: "выезжать (из страны)",
      deSentence:
        'Sie <span class="verb-red">reist</span> aus Deutschland <span class="verb-red">aus</span>.',
      ruSentence: "Она выезжает из Германии.",
    },
  },
  {
    level: "A2",
    front: {
      de: "heraufkommen",
      ru: "подниматься сюда (наверх)",
      deSentence: 'Er <span class="verb-red">kommt</span> die Treppe herauf.',
      ruSentence: "Он поднимается по лестнице.",
    },
    back: {
      de: "herunterkommen",
      ru: "спускаться сюда (вниз)",
      deSentence: 'Er <span class="verb-red">kommt</span> die Treppe herunter.',
      ruSentence: "Он спускается по лестнице.",
    },
  },
  {
    level: "A2",
    front: {
      de: "einfahren",
      ru: "въезжать (в гараж/тоннель)",
      deSentence:
        'Ich <span class="verb-red">fahre</span> in die Garage <span class="verb-red">ein</span>.',
      ruSentence: "Я заезжаю в гараж.",
    },
    back: {
      de: "ausfahren",
      ru: "выезжать (из гаража/тоннеля)",
      deSentence:
        'Ich <span class="verb-red">fahre</span> wieder <span class="verb-red">aus</span>.',
      ruSentence: "Я выезжаю обратно.",
    },
  },
  {
    level: "B1",
    front: {
      de: "anlegen",
      ru: "швартоваться / причаливать",
      deSentence:
        'Das Schiff <span class="verb-red">legt</span> am Kai <span class="verb-red">an</span>.',
      ruSentence: "Судно причаливает к причалу.",
    },
    back: {
      de: "ablegen",
      ru: "отчаливать / отходить от берега",
      deSentence:
        'Das Schiff <span class="verb-red">legt</span> vom Kai <span class="verb-red">ab</span>.',
      ruSentence: "Судно отходит от причала.",
    },
  },
  {
    level: "B1",
    front: {
      de: "aufsteigen",
      ru: "подниматься в классе / идти на повышение",
      deSentence:
        'Der Verein <span class="verb-red">steigt</span> in die erste Liga <span class="verb-red">auf</span>.',
      ruSentence: "Клуб выходит в первую лигу.",
    },
    back: {
      de: "absteigen",
      ru: "вылетать в низший класс / понижаться",
      deSentence:
        'Der Verein <span class="verb-red">steigt</span> aus der ersten Liga <span class="verb-red">ab</span>.',
      ruSentence: "Клуб вылетает из первой лиги.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sich nähern",
      ru: "приближаться",
      deSentence: 'Ich <span class="verb-red">nähere</span> mich dem Haus.',
      ruSentence: "Я приближаюсь к дому.",
    },
    back: {
      de: "sich entfernen",
      ru: "удаляться",
      deSentence: 'Ich <span class="verb-red">entferne</span> mich vom Haus.',
      ruSentence: "Я удаляюсь от дома.",
    },
  },
  {
    level: "B1",
    front: {
      de: "sich versammeln",
      ru: "собираться вместе",
      deSentence: 'Die Menschen <span class="verb-red">versammeln</span> sich.',
      ruSentence: "Люди собираются.",
    },
    back: {
      de: "sich zerstreuen",
      ru: "расходиться / рассеиваться",
      deSentence: 'Die Menschen <span class="verb-red">zerstreuen</span> sich.',
      ruSentence: "Люди расходятся.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zusammenkommen",
      ru: "сходиться / собираться",
      deSentence: 'Die Gruppe <span class="verb-red">kommt</span> zusammen.',
      ruSentence: "Группа собирается вместе.",
    },
    back: {
      de: "auseinandergehen",
      ru: "расходиться",
      deSentence: 'Die Gruppe <span class="verb-red">geht</span> auseinander.',
      ruSentence: "Группа расходится.",
    },
  },
  {
    level: "A2",
    front: {
      de: "vorausgehen",
      ru: "идти впереди",
      deSentence: 'Ich <span class="verb-red">gehe</span> voraus.',
      ruSentence: "Я иду впереди.",
    },
    back: {
      de: "hinterhergehen",
      ru: "идти следом / позади",
      deSentence: 'Ich <span class="verb-red">gehe</span> hinterher.',
      ruSentence: "Я иду следом.",
    },
  },
  {
    level: "A2",
    front: {
      de: "vorfahren",
      ru: "проезжать вперёд / подъезжать",
      deSentence:
        'Ich <span class="verb-red">fahre</span> einen Meter <span class="verb-red">vor</span>.',
      ruSentence: "Я проезжаю на метр вперёд.",
    },
    back: {
      de: "zurückfahren",
      ru: "сдавать назад",
      deSentence: 'Ich <span class="verb-red">fahre</span> 1 m zurück.',
      ruSentence: "Я сдаю на 1 м назад.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hochziehen",
      ru: "поднимать вверх (жалюзи)",
      deSentence:
        'Ich <span class="verb-red">ziehe</span> die Jalousie <span class="verb-red">hoch</span>.',
      ruSentence: "Я поднимаю жалюзи.",
    },
    back: {
      de: "herunterlassen",
      ru: "опускать вниз (жалюзи)",
      deSentence:
        'Ich <span class="verb-red">lasse</span> die Jalousie herunter.',
      ruSentence: "Я опускаю жалюзи.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hineinschieben",
      ru: "задвигать внутрь",
      deSentence:
        'Ich <span class="verb-red">schiebe</span> die Kiste ins Zimmer <span class="verb-red">hinein</span>.',
      ruSentence: "Я задвигаю ящик в комнату.",
    },
    back: {
      de: "herausschieben",
      ru: "выдвигать наружу",
      deSentence:
        'Ich <span class="verb-red">schiebe</span> die Kiste aus dem Zimmer <span class="verb-red">heraus</span>.',
      ruSentence: "Я выдвигаю ящик из комнаты.",
    },
  },
  {
    level: "A2",
    front: {
      de: "anhängen",
      ru: "прицеплять",
      deSentence:
        'Ich <span class="verb-red">hänge</span> den Anhänger <span class="verb-red">an</span>.',
      ruSentence: "Я прицепляю прицеп.",
    },
    back: {
      de: "abhängen",
      ru: "отцеплять",
      deSentence:
        'Ich <span class="verb-red">hänge</span> den Anhänger <span class="verb-red">ab</span>.',
      ruSentence: "Я отцепляю прицеп.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aufspannen",
      ru: "раскрывать (зонт)",
      deSentence:
        'Ich <span class="verb-red">spanne</span> den Schirm <span class="verb-red">auf</span>.',
      ruSentence: "Я раскрываю зонт.",
    },
    back: {
      de: "zusammenklappen",
      ru: "складывать (зонт)",
      deSentence:
        'Ich <span class="verb-red">klappe</span> den Schirm zusammen.',
      ruSentence: "Я складываю зонт.",
    },
  },
  {
    level: "A2",
    front: {
      de: "beschleunigen",
      ru: "ускорять",
      deSentence:
        'Die Technik <span class="verb-red">beschleunigt</span> den Prozess.',
      ruSentence: "Техника ускоряет процесс.",
    },
    back: {
      de: "verlangsamen",
      ru: "замедлять",
      deSentence:
        'Die Störung <span class="verb-red">verlangsamt</span> den Prozess.',
      ruSentence: "Сбой замедляет процесс.",
    },
  },
  {
    level: "B1",
    front: {
      de: "vereinfachen",
      ru: "упрощать",
      deSentence:
        'Ich <span class="verb-red">vereinfache</span> die Erklärung.',
      ruSentence: "Я упрощаю объяснение.",
    },
    back: {
      de: "verkomplizieren",
      ru: "усложнять",
      deSentence:
        'Ich <span class="verb-red">verkompliziere</span> die Erklärung.',
      ruSentence: "Я усложняю объяснение.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schärfen",
      ru: "затачивать / острить",
      deSentence: 'Ich <span class="verb-red">schärfe</span> das Messer.',
      ruSentence: "Я затачиваю нож.",
    },
    back: {
      de: "abstumpfen",
      ru: "тупиться / притупляться",
      deSentence:
        'Das Messer <span class="verb-red">stumpft</span> wieder <span class="verb-red">ab</span>.',
      ruSentence: "Нож снова тупится.",
    },
  },
  {
    level: "B1",
    front: {
      de: "gewähren",
      ru: "предоставлять (доступ/право)",
      deSentence: 'Die Firma <span class="verb-red">gewährt</span> mir Zugang.',
      ruSentence: "Фирма предоставляет мне доступ.",
    },
    back: {
      de: "entziehen",
      ru: "лишать (доступа/права)",
      deSentence:
        'Die Firma <span class="verb-red">entzieht</span> mir den Zugang.',
      ruSentence: "Фирма лишает меня доступа.",
    },
  },
  {
    level: "B2",
    front: {
      de: "bewilligen",
      ru: "одобрять / выделять (кредит/средства)",
      deSentence:
        'Die Bank <span class="verb-red">bewilligt</span> den Kredit.',
      ruSentence: "Банк одобряет кредит.",
    },
    back: {
      de: "verweigern",
      ru: "отказывать",
      deSentence:
        'Die Bank <span class="verb-red">verweigert</span> den Kredit.',
      ruSentence: "Банк отказывает в кредите.",
    },
  },
  {
    level: "B1",
    front: {
      de: "integrieren",
      ru: "интегрировать / включать в коллектив",
      deSentence:
        'Die Klasse <span class="verb-red">integriert</span> den Schüler.',
      ruSentence: "Класс интегрирует ученика.",
    },
    back: {
      de: "ausgrenzen",
      ru: "исключать / отчуждать",
      deSentence:
        'Die Klasse <span class="verb-red">grenzt</span> den Schüler <span class="verb-red">aus</span>.',
      ruSentence: "Класс отчуждает ученика.",
    },
  },
  {
    level: "B2",
    front: {
      de: "einbeziehen",
      ru: "включать / учитывать (расходы)",
      deSentence:
        'Ich <span class="verb-red">beziehe</span> die Kosten <span class="verb-red">ein</span>.',
      ruSentence: "Я включаю расходы.",
    },
    back: {
      de: "ausklammern",
      ru: "исключать из рассмотрения / выносить за скобки",
      deSentence:
        'Ich <span class="verb-red">klammere</span> die Kosten <span class="verb-red">aus</span>.',
      ruSentence: "Я оставляю расходы за скобками.",
    },
  },
  {
    level: "A2",
    front: {
      de: "gehorchen",
      ru: "подчиняться / слушаться",
      deSentence: 'Er <span class="verb-red">gehorcht</span> dem Befehl.',
      ruSentence: "Он подчиняется приказу.",
    },
    back: {
      de: "sich widersetzen",
      ru: "сопротивляться / не подчиняться",
      deSentence:
        'Er <span class="verb-red">widersetzt</span> sich dem Befehl.',
      ruSentence: "Он не подчиняется приказу.",
    },
  },
  {
    level: "B2",
    front: {
      de: "offenlegen",
      ru: "раскрывать / декларировать",
      deSentence:
        'Sie <span class="verb-red">legt</span> ihr Einkommen <span class="verb-red">offen</span>.',
      ruSentence: "Она раскрывает свой доход.",
    },
    back: {
      de: "verheimlichen",
      ru: "скрывать / утаивать",
      deSentence:
        'Sie <span class="verb-red">verheimlicht</span> ihr Einkommen.',
      ruSentence: "Она скрывает свой доход.",
    },
  },
  {
    level: "B1",
    front: {
      de: "sich ausdehnen",
      ru: "расширяться",
      deSentence:
        'Das Metall <span class="verb-red">dehnt</span> sich bei Wärme <span class="verb-red">aus</span>.',
      ruSentence: "Металл при нагревании расширяется.",
    },
    back: {
      de: "sich zusammenziehen",
      ru: "сжиматься",
      deSentence:
        'Das Metall <span class="verb-red">zieht</span> sich bei Kälte zusammen.',
      ruSentence: "Металл на холоде сжимается.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hissen",
      ru: "поднимать (флаг)",
      deSentence:
        'Die Soldaten <span class="verb-red">hissen</span> die Flagge.',
      ruSentence: "Солдаты поднимают флаг.",
    },
    back: {
      de: "einholen",
      ru: "спускать (флаг)",
      deSentence:
        'Die Soldaten <span class="verb-red">holen</span> die Flagge <span class="verb-red">ein</span>.',
      ruSentence: "Солдаты спускают флаг.",
    },
  },
  {
    level: "B2",
    front: {
      de: "aufrüsten",
      ru: "наращивать вооружения",
      deSentence:
        'Das Land <span class="verb-red">rüstet</span> <span class="verb-red">auf</span>.',
      ruSentence: "Страна наращивает вооружения.",
    },
    back: {
      de: "abrüsten",
      ru: "разоружаться / сокращать вооружения",
      deSentence:
        'Das Land <span class="verb-red">rüstet</span> <span class="verb-red">ab</span>.',
      ruSentence: "Страна сокращает вооружения.",
    },
  },
  {
    level: "B2",
    front: {
      de: "aufwerten",
      ru: "повышать курс (валюты)",
      deSentence:
        'Der Euro <span class="verb-red">wertet</span> <span class="verb-red">auf</span>.',
      ruSentence: "Евро укрепляется / дорожает.",
    },
    back: {
      de: "abwerten",
      ru: "понижать курс / девальвировать",
      deSentence:
        'Der Euro <span class="verb-red">wertet</span> <span class="verb-red">ab</span>.',
      ruSentence: "Евро ослабевает / дешевеет.",
    },
  },
  {
    level: "B2",
    front: {
      de: "verurteilen",
      ru: "осуждать / выносить обвинительный приговор",
      deSentence: 'Das Gericht <span class="verb-red">verurteilt</span> ihn.',
      ruSentence: "Суд осуждает его.",
    },
    back: {
      de: "freisprechen",
      ru: "оправдывать",
      deSentence: 'Das Gericht <span class="verb-red">spricht</span> ihn frei.',
      ruSentence: "Суд оправдывает его.",
    },
  },
  {
    level: "B1",
    front: {
      de: "verschlüsseln",
      ru: "шифровать",
      deSentence:
        'Ich <span class="verb-red">verschlüssele</span> die Nachricht.',
      ruSentence: "Я шифрую сообщение.",
    },
    back: {
      de: "entschlüsseln",
      ru: "расшифровывать",
      deSentence:
        'Ich <span class="verb-red">entschlüssele</span> die Nachricht.',
      ruSentence: "Я расшифровываю сообщение.",
    },
  },
  {
    level: "B1",
    front: {
      de: "komprimieren",
      ru: "сжимать / архивировать (файл)",
      deSentence: 'Ich <span class="verb-red">komprimiere</span> die Datei.',
      ruSentence: "Я сжимаю файл.",
    },
    back: {
      de: "dekomprimieren",
      ru: "распаковывать / разжимать (файл)",
      deSentence: 'Ich <span class="verb-red">dekomprimiere</span> die Datei.',
      ruSentence: "Я распаковываю файл.",
    },
  },
  {
    level: "B1",
    front: {
      de: "einwandern",
      ru: "иммигрировать (въезжать в страну)",
      deSentence:
        'Er <span class="verb-red">wandert</span> nach Kanada <span class="verb-red">ein</span>.',
      ruSentence: "Он иммигрирует в Канаду.",
    },
    back: {
      de: "auswandern",
      ru: "эмигрировать (выезжать из страны)",
      deSentence:
        'Er <span class="verb-red">wandert</span> aus Kanada <span class="verb-red">aus</span>.',
      ruSentence: "Он эмигрирует из Канады.",
    },
  },
  {
    level: "B1",
    front: {
      de: "vorrücken",
      ru: "продвигаться вперёд / наступать",
      deSentence: 'Die Soldaten <span class="verb-red">rücken</span> vor.',
      ruSentence: "Солдаты продвигаются вперёд.",
    },
    back: {
      de: "zurückweichen",
      ru: "отступать",
      deSentence: 'Die Soldaten <span class="verb-red">weichen</span> zurück.',
      ruSentence: "Солдаты отступают.",
    },
  },
  {
    level: "B1",
    front: {
      de: "ankoppeln",
      ru: "прицеплять / стыковать",
      deSentence:
        'Ich <span class="verb-red">kopple</span> den Anhänger <span class="verb-red">an</span>.',
      ruSentence: "Я прицепляю прицеп.",
    },
    back: {
      de: "abkoppeln",
      ru: "отцеплять / расстыковывать",
      deSentence:
        'Ich <span class="verb-red">kopple</span> den Anhänger <span class="verb-red">ab</span>.',
      ruSentence: "Я отцепляю прицеп.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fragen",
      ru: "спрашивать",
      deSentence: 'Ich <span class="verb-red">frage</span> den Lehrer.',
      ruSentence: "Я спрашиваю учителя.",
    },
    back: {
      de: "antworten",
      ru: "отвечать",
      deSentence: 'Der Lehrer <span class="verb-red">antwortet</span> mir.',
      ruSentence: "Учитель отвечает мне.",
    },
  },
  {
    level: "A1",
    front: {
      de: "suchen",
      ru: "искать",
      deSentence: 'Ich <span class="verb-red">suche</span> meinen Schlüssel.',
      ruSentence: "Я ищу свой ключ.",
    },
    back: {
      de: "finden",
      ru: "находить",
      deSentence: 'Ich <span class="verb-red">finde</span> meinen Schlüssel.',
      ruSentence: "Я нахожу свой ключ.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schicken",
      ru: "отправлять / посылать",
      deSentence:
        'Ich <span class="verb-red">schicke</span> dir eine Nachricht.',
      ruSentence: "Я отправляю тебе сообщение.",
    },
    back: {
      de: "bekommen",
      ru: "получать",
      deSentence: 'Du <span class="verb-red">bekommst</span> eine Nachricht.',
      ruSentence: "Ты получаешь сообщение.",
    },
  },
  {
    level: "A1",
    front: {
      de: "beginnen",
      ru: "начинать",
      deSentence: 'Wir <span class="verb-red">beginnen</span> den Unterricht.',
      ruSentence: "Мы начинаем занятие.",
    },
    back: {
      de: "beenden",
      ru: "заканчивать / завершать",
      deSentence: 'Wir <span class="verb-red">beenden</span> den Unterricht.',
      ruSentence: "Мы заканчиваем занятие.",
    },
  },
  {
    level: "A2",
    front: {
      de: "ausleihen",
      ru: "одалживать / брать напрокат",
      deSentence:
        'Ich <span class="verb-red">leihe</span> mir ein Buch <span class="verb-red">aus</span>.',
      ruSentence: "Я беру книгу в библиотеке.",
    },
    back: {
      de: "zurückgeben",
      ru: "возвращать (взятое)",
      deSentence: 'Ich <span class="verb-red">gebe</span> das Buch zurück.',
      ruSentence: "Я возвращаю книгу.",
    },
  },
  {
    level: "A2",
    front: {
      de: "loben",
      ru: "хвалить",
      deSentence: 'Die Chefin <span class="verb-red">lobt</span> das Team.',
      ruSentence: "Руководительница хвалит команду.",
    },
    back: {
      de: "kritisieren",
      ru: "критиковать",
      deSentence:
        'Die Chefin <span class="verb-red">kritisiert</span> den Fehler.',
      ruSentence: "Руководительница критикует ошибку.",
    },
  },
  {
    level: "A2",
    front: {
      de: "versprechen",
      ru: "обещать",
      deSentence:
        'Ich <span class="verb-red">verspreche</span> dir pünktlich zu sein.',
      ruSentence: "Я обещаю тебе прийти вовремя.",
    },
    back: {
      de: "brechen",
      ru: "нарушать (обещание)",
      deSentence: 'Er <span class="verb-red">bricht</span> sein Versprechen.',
      ruSentence: "Он нарушает своё обещание.",
    },
  },
  {
    level: "B1",
    front: {
      de: "zögern",
      ru: "колебаться / медлить",
      deSentence:
        'Sie <span class="verb-red">zögert</span> vor der Entscheidung.',
      ruSentence: "Она колеблется перед решением.",
    },
    back: {
      de: "sich entscheiden",
      ru: "решаться / принимать решение",
      deSentence: 'Sie <span class="verb-red">entscheidet</span> sich schnell.',
      ruSentence: "Она быстро принимает решение.",
    },
  },
  {
    level: "B1",
    front: {
      de: "ablehnen",
      ru: "отклонять / отказываться",
      deSentence:
        'Ich <span class="verb-red">lehne</span> das Angebot <span class="verb-red">ab</span>.',
      ruSentence: "Я отклоняю предложение.",
    },
    back: {
      de: "annehmen",
      ru: "принимать (предложение)",
      deSentence:
        'Ich <span class="verb-red">nehme</span> das Angebot <span class="verb-red">an</span>.',
      ruSentence: "Я принимаю предложение.",
    },
  },
  {
    level: "B1",
    front: {
      de: "vermeiden",
      ru: "избегать",
      deSentence: 'Wir <span class="verb-red">vermeiden</span> den Stau.',
      ruSentence: "Мы избегаем пробки.",
    },
    back: {
      de: "riskieren",
      ru: "рисковать",
      deSentence:
        'Wir <span class="verb-red">riskieren</span> eine Verspätung.',
      ruSentence: "Мы рискуем опоздать.",
    },
  },
  {
    level: "B1",
    front: {
      de: "begründen",
      ru: "обосновывать",
      deSentence: 'Er <span class="verb-red">begründet</span> seine Meinung.',
      ruSentence: "Он обосновывает своё мнение.",
    },
    back: {
      de: "behaupten",
      ru: "утверждать (без доказательств)",
      deSentence: 'Er <span class="verb-red">behauptet</span> das Gegenteil.',
      ruSentence: "Он утверждает обратное.",
    },
  },
  {
    level: "B2",
    front: {
      de: "befürworten",
      ru: "поддерживать / выступать за",
      deSentence:
        'Viele <span class="verb-red">befürworten</span> den neuen Plan.',
      ruSentence: "Многие поддерживают новый план.",
    },
    back: {
      de: "ablehnen",
      ru: "выступать против / отвергать",
      deSentence:
        'Einige <span class="verb-red">lehnen</span> den Plan <span class="verb-red">ab</span>.',
      ruSentence: "Некоторые отвергают план.",
    },
  },
  {
    level: "B2",
    front: {
      de: "verschweigen",
      ru: "умалчивать о чём-либо",
      deSentence:
        'Er <span class="verb-red">verschweigt</span> die wahren Gründe.',
      ruSentence: "Он умалчивает об истинных причинах.",
    },
    back: {
      de: "einräumen",
      ru: "признавать (ошибку/факт)",
      deSentence:
        'Er <span class="verb-red">räumt</span> den Fehler <span class="verb-red">ein</span>.',
      ruSentence: "Он признаёт ошибку.",
    },
  },
  {
    level: "B2",
    front: {
      de: "anhäufen",
      ru: "накапливать / скапливать",
      deSentence:
        'Sie <span class="verb-red">häufen</span> Schulden <span class="verb-red">an</span>.',
      ruSentence: "Они накапливают долги.",
    },
    back: {
      de: "abbauen",
      ru: "сокращать / погашать (долги)",
      deSentence:
        'Sie <span class="verb-red">bauen</span> Schulden <span class="verb-red">ab</span>.',
      ruSentence: "Они погашают долги.",
    },
  },
  {
    level: "B2",
    front: {
      de: "zusammenfassen",
      ru: "обобщать / резюмировать",
      deSentence:
        'Ich <span class="verb-red">fasse</span> die Ergebnisse zusammen.',
      ruSentence: "Я обобщаю результаты.",
    },
    back: {
      de: "ausführen",
      ru: "подробно излагать / разворачивать",
      deSentence:
        'Ich <span class="verb-red">führe</span> den Punkt genauer <span class="verb-red">aus</span>.',
      ruSentence: "Я подробнее излагаю этот пункт.",
    },
  },

  // ==========================================
  // РАЗДЕЛ 2. ПРИЛАГАТЕЛЬНЫЕ-АНТОНИМЫ ИЗ ВИДЕО
  // Источник: "300 Adjektive & Gegenteile" (bpNMDj8Q91U)
  // ==========================================

  // Пара прилагательных из описания и начала видео (00:00:02): большой <-> маленький
  {
    level: "A1",
    front: {
      de: "groß",
      ru: "большой / высокий",
      deSentence: "Das Haus ist groß.",
      ruSentence: "Дом большой.",
    },
    back: {
      de: "klein",
      ru: "маленький / невысокий",
      deSentence: "Das Haus ist klein.",
      ruSentence: "Дом маленький.",
    },
  },
  // Пара прилагательных из описания видео: старый <-> молодой
  {
    level: "A1",
    front: {
      de: "alt",
      ru: "старый",
      deSentence: "Der Baum ist alt.",
      ruSentence: "Дерево старое.",
    },
    back: {
      de: "jung",
      ru: "молодой",
      deSentence: "Der Baum ist jung.",
      ruSentence: "Дерево молодое.",
    },
  },
  // Пара прилагательных из описания и транскрипта видео (00:01:19): дорогой <-> дешёвый
  {
    level: "A1",
    front: {
      de: "teuer",
      ru: "дорогой",
      deSentence: "Das Auto ist teuer.",
      ruSentence: "Машина дорогая.",
    },
    back: {
      de: "billig",
      ru: "дешёвый",
      deSentence: "Das Auto ist billig.",
      ruSentence: "Машина дешёвая.",
    },
  },
  // Пара прилагательных из описания и транскрипта видео (00:00:48): быстрый <-> медленный
  {
    level: "A1",
    front: {
      de: "schnell",
      ru: "быстрый",
      deSentence: "Der Zug ist schnell.",
      ruSentence: "Поезд быстрый.",
    },
    back: {
      de: "langsam",
      ru: "медленный",
      deSentence: "Der Zug ist langsam.",
      ruSentence: "Поезд медленный.",
    },
  },
  // Пара прилагательных из описания видео: дружелюбный <-> недружелюбный
  {
    level: "A2",
    front: {
      de: "freundlich",
      ru: "дружелюбный / приветливый",
      deSentence: "Die Nachbarin ist freundlich.",
      ruSentence: "Соседка дружелюбная.",
    },
    back: {
      de: "unfreundlich",
      ru: "недружелюбный / неприветливый",
      deSentence: "Die Nachbarin ist unfreundlich.",
      ruSentence: "Соседка недружелюбная.",
    },
  },
  // Пара прилагательных из описания и транскрипта видео (00:11:39): смелый <-> пугливый / боязливый
  {
    level: "A2",
    front: {
      de: "mutig",
      ru: "смелый / храбрый",
      deSentence: "Das Kind ist mutig.",
      ruSentence: "Ребёнок смелый.",
    },
    back: {
      de: "ängstlich",
      ru: "пугливый / боязливый / тревожный",
      deSentence: "Das Kind ist ängstlich.",
      ruSentence: "Ребёнок боязливый.",
    },
  },
  // Пара прилагательных из описания видео: основательный <-> поверхностный
  {
    level: "B2",
    front: {
      de: "gründlich",
      ru: "основательный / тщательный",
      deSentence: "Die Analyse ist gründlich.",
      ruSentence: "Анализ тщательный.",
    },
    back: {
      de: "oberflächlich",
      ru: "поверхностный",
      deSentence: "Die Analyse ist oberflächlich.",
      ruSentence: "Анализ поверхностный.",
    },
  },
  // Пара прилагательных из описания и транскрипта видео (00:38:23): конструктивный <-> деструктивный
  {
    level: "B2",
    front: {
      de: "konstruktiv",
      ru: "конструктивный / созидательный",
      deSentence: "Der Vorschlag ist konstruktiv.",
      ruSentence: "Предложение конструктивное.",
    },
    back: {
      de: "destruktiv",
      ru: "деструктивный / разрушительный",
      deSentence: "Die Kritik ist destruktiv.",
      ruSentence: "Критика разрушительная.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:02:06): громкий <-> тихий
  {
    level: "A1",
    front: {
      de: "laut",
      ru: "громкий",
      deSentence: "Die Musik ist laut.",
      ruSentence: "Музыка громкая.",
    },
    back: {
      de: "leise",
      ru: "тихий",
      deSentence: "Die Musik ist leise.",
      ruSentence: "Музыка тихая.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:02:21): толстый <-> тонкий
  {
    level: "A1",
    front: {
      de: "dick",
      ru: "толстый",
      deSentence: "Das Buch ist dick.",
      ruSentence: "Книга толстая.",
    },
    back: {
      de: "dünn",
      ru: "тонкий",
      deSentence: "Das Buch ist dünn.",
      ruSentence: "Книга тонкая.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:03:23): светлый <-> тёмный
  {
    level: "A1",
    front: {
      de: "hell",
      ru: "светлый",
      deSentence: "Das Zimmer ist hell.",
      ruSentence: "Комната светлая.",
    },
    back: {
      de: "dunkel",
      ru: "тёмный",
      deSentence: "Das Zimmer ist dunkel.",
      ruSentence: "Комната тёмная.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:10:06): умный <-> глупый
  {
    level: "A2",
    front: {
      de: "intelligent",
      ru: "умный / сообразительный",
      deSentence: "Die Lösung ist intelligent.",
      ruSentence: "Решение умное.",
    },
    back: {
      de: "dumm",
      ru: "глупый",
      deSentence: "Der Fehler war dumm.",
      ruSentence: "Ошибка была глупой.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:10:52): тёплый <-> холодный
  {
    level: "A1",
    front: {
      de: "warm",
      ru: "тёплый",
      deSentence: "Der Tee ist warm.",
      ruSentence: "Чай тёплый.",
    },
    back: {
      de: "kalt",
      ru: "холодный",
      deSentence: "Der Tee ist kalt.",
      ruSentence: "Чай холодный.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:35:21): гибкий <-> негибкий
  {
    level: "B1",
    front: {
      de: "flexibel",
      ru: "гибкий",
      deSentence: "Der Plan ist flexibel.",
      ruSentence: "План гибкий.",
    },
    back: {
      de: "unflexibel",
      ru: "негибкий",
      deSentence: "Die Regel ist unflexibel.",
      ruSentence: "Правило негибкое.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:39:58): уместный / релевантный <-> неуместный / нерелевантный
  {
    level: "B2",
    front: {
      de: "relevant",
      ru: "релевантный / важный по теме",
      deSentence: "Die Information ist relevant.",
      ruSentence: "Информация важна по теме.",
    },
    back: {
      de: "irrelevant",
      ru: "нерелевантный / несущественный",
      deSentence: "Das Detail ist irrelevant.",
      ruSentence: "Эта деталь несущественна.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:40:29): эффективный <-> неэффективный
  {
    level: "B1",
    front: {
      de: "effektiv",
      ru: "эффективный / действенный",
      deSentence: "Die Methode ist effektiv.",
      ruSentence: "Метод эффективен.",
    },
    back: {
      de: "ineffektiv",
      ru: "неэффективный / недейственный",
      deSentence: "Die Methode ist ineffektiv.",
      ruSentence: "Метод неэффективен.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:41:01): законный <-> незаконный
  {
    level: "B1",
    front: {
      de: "legal",
      ru: "законный / легальный",
      deSentence: "Das Verfahren ist legal.",
      ruSentence: "Процедура законна.",
    },
    back: {
      de: "illegal",
      ru: "незаконный / нелегальный",
      deSentence: "Das Verfahren ist illegal.",
      ruSentence: "Процедура незаконна.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:50:56): аналоговый <-> цифровой
  {
    level: "B1",
    front: {
      de: "analog",
      ru: "аналоговый",
      deSentence: "Das Signal ist analog.",
      ruSentence: "Сигнал аналоговый.",
    },
    back: {
      de: "digital",
      ru: "цифровой",
      deSentence: "Das Signal ist digital.",
      ruSentence: "Сигнал цифровой.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:54:20): прямой <-> косвенный
  {
    level: "B1",
    front: {
      de: "direkt",
      ru: "прямой / непосредственный",
      deSentence: "Die Antwort ist direkt.",
      ruSentence: "Ответ прямой.",
    },
    back: {
      de: "indirekt",
      ru: "косвенный",
      deSentence: "Die Antwort ist indirekt.",
      ruSentence: "Ответ косвенный.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:54:51): постоянный <-> переменный
  {
    level: "B1",
    front: {
      de: "konstant",
      ru: "постоянный / неизменный",
      deSentence: "Der Preis ist konstant.",
      ruSentence: "Цена постоянная.",
    },
    back: {
      de: "variabel",
      ru: "переменный / изменчивый",
      deSentence: "Der Preis ist variabel.",
      ruSentence: "Цена переменная.",
    },
  },
  // Пара прилагательных из транскрипта видео (00:58:15): привлекательный <-> непривлекательный
  {
    level: "A2",
    front: {
      de: "attraktiv",
      ru: "привлекательный",
      deSentence: "Das Angebot ist attraktiv.",
      ruSentence: "Предложение привлекательное.",
    },
    back: {
      de: "unattraktiv",
      ru: "непривлекательный",
      deSentence: "Das Angebot ist unattraktiv.",
      ruSentence: "Предложение непривлекательное.",
    },
  },
  // Пара прилагательных из транскрипта видео (01:01:08): женский / фемининный <-> мужской / маскулинный
  {
    level: "B2",
    front: {
      de: "feminin",
      ru: "женственный / фемининный",
      deSentence: "Der Stil wirkt feminin.",
      ruSentence: "Стиль выглядит женственно.",
    },
    back: {
      de: "maskulin",
      ru: "мужественный / маскулинный",
      deSentence: "Der Stil wirkt maskulin.",
      ruSentence: "Стиль выглядит мужественно.",
    },
  },
  // Пара прилагательных из транскрипта видео (01:01:54): активный <-> пассивный
  {
    level: "A2",
    front: {
      de: "aktiv",
      ru: "активный",
      deSentence: "Er ist im Verein aktiv.",
      ruSentence: "Он активно участвует в клубе.",
    },
    back: {
      de: "passiv",
      ru: "пассивный",
      deSentence: "Er bleibt dabei passiv.",
      ruSentence: "Он остаётся при этом пассивным.",
    },
  },
  // Пара прилагательных из транскрипта видео (01:07:55): абстрактный <-> конкретный
  {
    level: "B2",
    front: {
      de: "abstrakt",
      ru: "абстрактный",
      deSentence: "Der Begriff ist abstrakt.",
      ruSentence: "Понятие абстрактное.",
    },
    back: {
      de: "konkret",
      ru: "конкретный",
      deSentence: "Das Beispiel ist konkret.",
      ruSentence: "Пример конкретный.",
    },
  },
  // Пара прилагательных из транскрипта видео (01:10:43): практический <-> теоретический
  {
    level: "B1",
    front: {
      de: "praktisch",
      ru: "практический / практичный",
      deSentence: "Die Übung ist praktisch.",
      ruSentence: "Упражнение практическое.",
    },
    back: {
      de: "theoretisch",
      ru: "теоретический",
      deSentence: "Der Teil ist theoretisch.",
      ruSentence: "Эта часть теоретическая.",
    },
  },
  // Пара прилагательных из транскрипта видео (01:15:07): сконцентрированный <-> не сконцентрированный
  {
    level: "B1",
    front: {
      de: "konzentriert",
      ru: "сконцентрированный / сосредоточенный",
      deSentence: "Sie arbeitet konzentriert.",
      ruSentence: "Она работает сосредоточенно.",
    },
    back: {
      de: "unkonzentriert",
      ru: "несконцентрированный / рассеянный",
      deSentence: "Sie arbeitet heute unkonzentriert.",
      ruSentence: "Сегодня она работает рассеянно.",
    },
  },
];

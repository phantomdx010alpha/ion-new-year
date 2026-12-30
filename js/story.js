// Names and every line of on-screen text. Akii may change any of them.
var G = window.G || {};

G.NAMES = { him: 'Akii', her: 'Ion' };

G.STORY = {
  title: G.NAMES.him.toLowerCase() + ' & ' + G.NAMES.her.toLowerCase(),
  start: 'tap to start',
  resume: 'tap to continue',          // DRAFT for Akii (after a reload)
  restart: 'swipe up to start over',  // DRAFT for Akii
  walkHint: 'hold to walk',
  again: 'again?',
  noteHint: 'tap the note',
  pushHint: 'tap to push',
  popHint: 'tap to catch it',
  reelHint: 'swipe up',
  openHint: 'tap to open',
  heartHint: 'press the heart',
  sendHint: 'tap to send',
  ok: 'u ok?',
  // Akii's words for the notes in s8, in turn. He sends first, she answers.
  greetings: ['magandang umaga ganda', 'good morning baby', 'magandang gabi aking mahal', 'goodnight baby'],
  hi: 'hi',
  s7love: 'i love you',
  s7loveBack: 'i love you too',
  letterMissing: '(letter goes here)',

  sameTime: 'same time?',     // DRAFT for Akii: the note that opens s3

  // Akii's script, one caption at a time (docs/SCRIPT.md, word for word).
  // DRAFTS for Akii: hints and the button in s3b and s6b.
  addHint: 'tap to add',
  answerHint: 'tap to answer',
  addFriend: 'add friend',
  drawHint: 'tap to draw',
  pinHint: 'tap to pin your note',   // DRAFT for Akii (s9)

  script: {
    s1: [
      "before you, my days were full. classes, my internship, things to do.",
      "i was busy from morning to night, and i was doing it mostly on my own.",
      "i wasn't looking for anyone. it never even crossed my mind.",
      "when i had a little time, i played random roblox games just to switch off."
    ],
    s2: [
      "one day i ended up in a game called \"are you lonely?\"",
      "trees, a cabin, soft music. a place to sit and do nothing.",
      "i only came to relax. then i met you there."
    ],
    s3: [
      "we just talked at first. small things. how was your day?",
      "neither of us called it anything.",
      "then somehow we were both showing up at the same time, every single day.",
      "that became the part of the day i waited for."
    ],
    s3b: [
      "we added each other, and found each other outside that little world too.",
      "discord was for one thing: movies."
    ],
    s4: [
      "our first one was slenderman, because of course we picked a horror.",
      "one movie turned into many, until we were watching something together every day.",
      "somewhere in there, i got attached to you."
    ],
    s5: [
      "then came the reels. so many reels.",
      "you, scrolling every free minute. me, watching whatever you sent.",
      "it was a small thing, but it meant you were thinking of me."
    ],
    s6: [
      "i turned 19, and you made me a bouquet and a card.",
      "you told me it's okay to rest, and that i don't have to carry everything alone.",
      "you said you were proud of me. i read it and i melted.",
      "that day i decided i wanted to do better, for you."
    ],
    s6b: [
      "so i started building you something of your own.",
      "late nights, after class and work, one small piece at a time."
    ],
    s7: [
      "on your 22nd birthday, i gave you IONIC.",
      "a birthday card, with things to help you study, look after your health, and play.",
      "that day we finally said what we both already felt."
    ],
    s7b: [
      "then your internship started, and life got loud for both of us.",
      "some days were very full. we still checked on each other. every day."
    ],
    s8: [
      "you work nights in a lab in the philippines. i'm here in india, two and a half hours behind.",
      "when your shift is starting, my day is winding down.",
      "it isn't always easy. we find the time anyway."
    ],
    s9: [
      "a year ago i sat in a place like this, alone.",
      "tonight i came back to tell you what that year was."
    ],
    finale: [
      "you wished you could cross all those miles to hug me.",
      "i can't do it for real yet. so here's me, doing it first.",
      "happy new year, baby."
    ]
  },

  // Chapter cards. DRAFT for Akii: '2026' where no month is known.
  // hour = where his clock hands start (decoration only); hers is 2.5 ahead.
  chapters: {
    s1: { month: 'december 2025', hour: 8 },
    s2: { month: 'december 2025', hour: 9 },
    s3: { month: '2026', hour: 9.5 },
    s3b: { month: '2026', hour: 9.5 },
    s4: { month: '2026', hour: 10 },
    s5: { month: '2026', hour: 4 },
    s6: { month: '12 august 2026', hour: 7 },
    s6b: { month: 'august 2026', hour: 11 },
    s7: { month: '18 september 2026', hour: 8 },
    s7b: { month: '2026', hour: 6 },
    s8: { month: '2026', hour: 5 },
    s9: { month: 'december 2026', hour: 9 },
    finale: { month: 'december 2026', hour: 9.5 }
  }
};

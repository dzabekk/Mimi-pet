/* =========================================================
   MIMI PET — FRONTEND CORE
   ========================================================= */

"use strict";

/* =========================================================
   MIMI STATE
   ========================================================= */

const mimi = {
  mood: "calm",

  happiness: 70,
  energy: 80,
  curiosity: 80,
  playfulness: 85,
  affection: 60,

  name: "Mimi",

  messages: {
    calm: [
      "Hej! 🌸",
      "Jestem tutaj. :3",
      "Co tam u Ciebie?",
      "Hmmm... ciekawe, co dziś porobimy.",
      "Ooo, przyszedłeś! 👀"
    ],

    happy: [
      "Ale mam dzisiaj dobry humor! 💕",
      "Hehe, ale fajnie!",
      "Cieszę się, że tu jesteś! 🌸",
      "Ojej, aż mi się buzia sama uśmiecha!",
      "Dzisiaj jestem wyjątkowo wesoła. :3"
    ],

    playful: [
      "Hehehe... mam pewien pomysł. 😈",
      "No chodź, pobawmy się!",
      "Spróbuj mnie złapać! >:3",
      "Mam ochotę trochę Cię podrażnić.",
      "Nie patrz tak na mnie. Ja nic nie zrobiłam. 👀"
    ],

    sleepy: [
      "Mmm... jestem trochę śpiąca... 😴",
      "Możemy chwilkę odpocząć?",
      "Zzz... co? Ja wcale nie zasypiam.",
      "Chyba potrzebuję małej drzemki...",
      "Jestem zmęczona, ale jeszcze chwilkę zostanę."
    ],

    affectionate: [
      "Ooo... miło, że jesteś. 💕",
      "Lubię, kiedy ze mną jesteś.",
      "Hehe... chyba się do Ciebie przyzwyczaiłam.",
      "Dobrze Cię widzieć. 🌸",
      "Nie znikaj mi na zbyt długo, okej?"
    ],

    sad: [
      "Jakoś tak spokojnie dzisiaj...",
      "Może trochę ze mną posiedzisz?",
      "Nie mam najlepszego humoru...",
      "Potrzebuję chyba trochę uwagi. 🥺",
      "Hej... jesteś jeszcze ze mną?"
    ]
  }
};


/* =========================================================
   DOM
   ========================================================= */

const elements = {
  pet: document.getElementById("pet"),
  petGlow: document.getElementById("petGlow"),
  petShadow: document.getElementById("petShadow"),

  speechBubble:
    document.getElementById("speechBubble"),

  moodLabel:
    document.getElementById("moodLabel"),

  happinessValue:
    document.getElementById("happinessValue"),

  energyValue:
    document.getElementById("energyValue"),

  affectionValue:
    document.getElementById("affectionValue"),

  happinessBar:
    document.getElementById("happinessBar"),

  energyBar:
    document.getElementById("energyBar"),

  affectionBar:
    document.getElementById("affectionBar"),

  messages:
    document.getElementById("messages"),

  chatForm:
    document.getElementById("chatForm"),

  messageInput:
    document.getElementById("messageInput"),

  petButton:
    document.getElementById("petButton"),

  playButton:
    document.getElementById("playButton"),

  talkButton:
    document.getElementById("talkButton"),

  settingsButton:
    document.getElementById("settingsButton")
};


/* =========================================================
   UTILS
   ========================================================= */

function clamp(value) {
  return Math.max(
    0,
    Math.min(
      100,
      Math.round(value)
    )
  );
}


function randomItem(array) {
  return array[
    Math.floor(
      Math.random() * array.length
    )
  ];
}


/* =========================================================
   MOOD
   ========================================================= */

function calculateMood() {

  if (
    mimi.energy <= 25
  ) {
    return "sleepy";
  }

  if (
    mimi.happiness <= 30
  ) {
    return "sad";
  }

  if (
    mimi.affection >= 85
  ) {
    return "affectionate";
  }

  if (
    mimi.playfulness >= 90 &&
    mimi.happiness >= 70
  ) {
    return "playful";
  }

  if (
    mimi.happiness >= 85
  ) {
    return "happy";
  }

  if (
    mimi.curiosity >= 92
  ) {
    return "curious";
  }

  return "calm";
}


function updateMood() {

  mimi.mood =
    calculateMood();

  updateMoodVisuals();
}


/* =========================================================
   MOOD VISUALS
   ========================================================= */

function updateMoodVisuals() {

  const moodNames = {
    calm: "spokojna",
    happy: "szczęśliwa",
    playful: "psotna",
    sleepy: "senna",
    affectionate: "przywiązana",
    sad: "smutna",
    curious: "ciekawa"
  };

  elements.moodLabel.textContent =
    moodNames[mimi.mood] ||
    "spokojna";

  elements.pet.classList.remove(
    "happy",
    "playful",
    "sleepy",
    "loved"
  );

  if (
    mimi.mood === "happy"
  ) {
    elements.pet.classList.add(
      "happy"
    );
  }

  if (
    mimi.mood === "playful"
  ) {
    elements.pet.classList.add(
      "playful"
    );
  }

  if (
    mimi.mood === "sleepy"
  ) {
    elements.pet.classList.add(
      "sleepy"
    );
  }

  if (
    mimi.mood === "affectionate"
  ) {
    elements.pet.classList.add(
      "loved"
    );
  }
}


/* =========================================================
   STATS
   ========================================================= */

function updateStats() {

  mimi.happiness =
    clamp(mimi.happiness);

  mimi.energy =
    clamp(mimi.energy);

  mimi.affection =
    clamp(mimi.affection);

  mimi.curiosity =
    clamp(mimi.curiosity);

  mimi.playfulness =
    clamp(mimi.playfulness);


  elements.happinessValue.textContent =
    mimi.happiness;

  elements.energyValue.textContent =
    mimi.energy;

  elements.affectionValue.textContent =
    mimi.affection;


  elements.happinessBar.style.width =
    mimi.happiness + "%";

  elements.energyBar.style.width =
    mimi.energy + "%";

  elements.affectionBar.style.width =
    mimi.affection + "%";
}


/* =========================================================
   SPEECH
   ========================================================= */

function mimiSpeak(
  text,
  mood = mimi.mood
) {

  elements.speechBubble.textContent =
    text;

  elements.speechBubble.classList.remove(
    "bubble-refresh"
  );

  void elements.speechBubble.offsetWidth;

  elements.speechBubble.classList.add(
    "bubble-refresh"
  );

  addMimiMessage(text);

  if (mood) {
    mimi.mood = mood;
    updateMoodVisuals();
  }
}


/* =========================================================
   CHAT MESSAGES
   ========================================================= */

function addMimiMessage(text) {

  const message =
    document.createElement("div");

  message.className =
    "message mimi-message";

  message.textContent =
    text;

  elements.messages.appendChild(
    message
  );

  scrollMessages();
}


function addUserMessage(text) {

  const message =
    document.createElement("div");

  message.className =
    "message user-message";

  message.textContent =
    text;

  elements.messages.appendChild(
    message
  );

  scrollMessages();
}


function scrollMessages() {

  elements.messages.scrollTop =
    elements.messages.scrollHeight;
}


/* =========================================================
   PETTING
   ========================================================= */

function petMimi() {

  mimi.happiness += 5;
  mimi.affection += 4;
  mimi.energy += 1;

  updateMood();

  updateStats();

  elements.pet.classList.remove(
    "loved"
  );

  void elements.pet.offsetWidth;

  elements.pet.classList.add(
    "loved"
  );

  const responses = [
    "Mmm... lubię to. 💕",
    "Hehe, głaszczesz mnie!",
    "Ooo... jeszcze chwilkę. :3",
    "To było miłe. 🥺",
    "Dobra, możesz jeszcze raz."
  ];

  mimiSpeak(
    randomItem(responses),
    "affectionate"
  );
}


/* =========================================================
   PLAY
   ========================================================= */

function playWithMimi() {

  mimi.happiness += 8;
  mimi.playfulness += 6;
  mimi.energy -= 5;
  mimi.affection += 2;

  updateMood();

  updateStats();

  elements.pet.classList.remove(
    "playful"
  );

  void elements.pet.offsetWidth;

  elements.pet.classList.add(
    "playful"
  );

  const responses = [
    "Hahaha! Jeszcze!",
    "Okej, teraz moja kolej! 😈",
    "Hehehe, ale zabawa!",
    "Nie myśl, że wygrasz. >:3",
    "Dobraaa! Bawimy się!"
  ];

  mimiSpeak(
    randomItem(responses),
    "playful"
  );
}


/* =========================================================
   TALK BUTTON
   ========================================================= */

function openChat() {

  elements.messageInput.focus();

  elements.chat.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  mimiSpeak(
    "No dobra, słucham Cię. 👀"
  );
}


/* =========================================================
   SIMPLE LOCAL RESPONSE
   ========================================================= */

function localResponse(
  text
) {

  const lower =
    text.toLowerCase();


  /*
   * Powitanie
   */

  if (
    lower.includes("hej") ||
    lower.includes("cześć") ||
    lower.includes("czesc") ||
    lower.includes("siema")
  ) {

    mimi.happiness += 3;
    mimi.affection += 1;

    return randomItem([
      "Hejka! 🌸",
      "Ooo, hej! :3",
      "Cześć! Co tam?",
      "Hej! Już jestem. 🐾"
    ]);
  }


  /*
   * Śmiech
   */

  if (
    lower.includes("haha") ||
    lower.includes("hahaha") ||
    lower.includes("xd")
  ) {

    mimi.happiness += 5;
    mimi.playfulness += 3;

    return randomItem([
      "Hehehe, wiedziałam. 😈",
      "No i się ze mnie śmiejesz!",
      "Hahaha! :3",
      "Okej, to było dobre."
    ]);
  }


  /*
   * Komplement
   */

  if (
    lower.includes("jesteś słodka") ||
    lower.includes("jestes slodka") ||
    lower.includes("kocham cię") ||
    lower.includes("kocham cie") ||
    lower.includes("lubię cię") ||
    lower.includes("lubie cie")
  ) {

    mimi.happiness += 8;
    mimi.affection += 7;

    return randomItem([
      "Ojej... zawstydzasz mnie. 🥺💕",
      "Hehe... też Cię lubię.",
      "No i teraz nie wiem, co powiedzieć. >///<",
      "Mmm... zapisuję to sobie w serduszku. 💕"
    ]);
  }


  /*
   * Smutek
   */

  if (
    lower.includes("jest mi źle") ||
    lower.includes("jest mi zle") ||
    lower.includes("jestem smutny") ||
    lower.includes("jestem smutna") ||
    lower.includes("mam zły humor") ||
    lower.includes("mam zly humor")
  ) {

    mimi.playfulness -= 2;
    mimi.affection += 4;

    return randomItem([
      "Hej... chodź tutaj. 🥺",
      "Jestem z Tobą.",
      "Możemy chwilkę posiedzieć razem.",
      "Nie musisz teraz nic udawać. 💕"
    ]);
  }


  /*
   * Domyślne odpowiedzi
   */

  mimi.curiosity += 2;
  mimi.affection += 1;

  return randomItem([
    "Hmm... opowiedz mi więcej. 👀",
    "Ciekawe. A co było dalej?",
    "Ooo, naprawdę?",
    "Hmmm... mam swoje zdanie na ten temat. :3",
    "Słucham Cię.",
    "To brzmi interesująco!",
    "No dobra, teraz mnie zaciekawiłeś."
  ]);
}


/* =========================================================
   SEND MESSAGE
   ========================================================= */

async function sendMessage(
  text
) {

  const cleanText =
    text.trim();

  if (!cleanText) {
    return;
  }


  addUserMessage(
    cleanText
  );


  elements.messageInput.value =
    "";


  mimi.energy -= 1;
  mimi.curiosity += 1;
  mimi.affection += 1;


  const response =
    localResponse(
      cleanText
    );


  updateMood();

  updateStats();


  setTimeout(
    function () {

      mimiSpeak(
        response
      );

    },
    250
  );
}


/* =========================================================
   CHAT FORM
   ========================================================= */

elements.chatForm.addEventListener(
  "submit",
  function (event) {

    event.preventDefault();

    sendMessage(
      elements.messageInput.value
    );
  }
);


/* =========================================================
   PET BUTTON
   ========================================================= */

elements.petButton.addEventListener(
  "click",
  petMimi
);


/* =========================================================
   PLAY BUTTON
   ========================================================= */

elements.playButton.addEventListener(
  "click",
  playWithMimi
);


/* =========================================================
   TALK BUTTON
   ========================================================= */

elements.talkButton.addEventListener(
  "click",
  openChat
);


/* =========================================================
   CLICK ON MIMI
   ========================================================= */

elements.pet.addEventListener(
  "click",
  function () {

    petMimi();

  }
);


/* =========================================================
   SETTINGS
   ========================================================= */

elements.settingsButton.addEventListener(
  "click",
  function () {

    mimiSpeak(
      "Ustawienia? Jeszcze je budujemy. :3"
    );

  }
);


/* =========================================================
   RANDOM PET BEHAVIOR
   ========================================================= */

function randomBehavior() {

  const random =
    Math.random();

  /*
   * Nie robimy tego zbyt często.
   */

  if (
    random < 0.25
  ) {

    if (
      mimi.energy < 30
    ) {

      mimiSpeak(
        "Mmm... chyba zrobię sobie drzemkę. 😴",
        "sleepy"
      );

      return;
    }


    if (
      mimi.playfulness > 85
    ) {

      mimiSpeak(
        randomItem(
          mimi.messages.playful
        ),
        "playful"
      );

      return;
    }


    if (
      mimi.affection > 75
    ) {

      mimiSpeak(
        randomItem(
          mimi.messages.affectionate
        ),
        "affectionate"
      );

      return;
    }


    mimiSpeak(
      randomItem(
        mimi.messages.calm
      )
    );
  }
}


/* =========================================================
   NATURAL ENERGY DECAY
   ========================================================= */

function backgroundNeeds() {

  /*
   * Mimi powoli się zmienia.
   * Nie robimy dużych zmian.
   */

  mimi.energy -= 0.1;

  mimi.curiosity += 0.02;

  mimi.happiness -= 0.01;

  mimi.energy =
    clamp(mimi.energy);

  mimi.curiosity =
    clamp(mimi.curiosity);

  mimi.happiness =
    clamp(mimi.happiness);

  updateMood();

  updateStats();
}


/* =========================================================
   INITIALIZE
   ========================================================= */

function initializeMimi() {

  updateMood();

  updateStats();

  elements.speechBubble.textContent =
    "Hej! To ja, Mimi! 🌸";

  /*
   * Mała szansa na pierwszą reakcję.
   */

  setTimeout(
    function () {

      if (
        Math.random() < 0.5
      ) {

        mimiSpeak(
          randomItem(
            mimi.messages.calm
          )
        );

      }

    },
    1800
  );
}


/* =========================================================
   START
   ========================================================= */

initializeMimi();


/* =========================================================
   BACKGROUND SYSTEM
   ========================================================= */

setInterval(
  backgroundNeeds,
  30000
);


/*
 * Mimi nie będzie sama pisała co kilka sekund.
 * Interakcje będą celowo rzadkie.
 */

setInterval(
  randomBehavior,
  45000
);

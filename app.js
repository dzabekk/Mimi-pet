"use strict";

/* =========================================================
   MIMI PET — REAL AI VERSION
   Frontend:
   - prawdziwy backend mimi-chat
   - pamięć Supabase obsługiwana przez backend
   - prawdziwe odpowiedzi Mimi
   - lokalny stan wizualny peta
   - obsługa błędów
   - brak kluczy API w przeglądarce
   ========================================================= */


/* =========================================================
   CONFIG
   ========================================================= */

const MIMI_API_URL =
  "https://ngckyexulnbvqpokfmtk.supabase.co/functions/v1/mimi-chat";

const USER_ID_STORAGE_KEY =
  "mimi_user_id";


/* =========================================================
   MIMI LOCAL STATE
   ========================================================= */

const mimi = {

  mood: "calm",

  happiness: 70,
  energy: 80,
  curiosity: 80,
  playfulness: 85,
  affection: 60,

  isThinking: false,
  isBusy: false

};


/* =========================================================
   DOM
   ========================================================= */

const elements = {

  pet:
    document.getElementById("pet"),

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
   USER ID
   ========================================================= */

/*
 * Nie wpisujemy ID bezpośrednio do kodu.
 *
 * Przy pierwszym uruchomieniu przeglądarka poprosi
 * o ID użytkownika.
 *
 * Potem ID zostanie zapisane lokalnie.
 */

function getUserId() {

  let userId =
    localStorage.getItem(
      USER_ID_STORAGE_KEY
    );

  if (userId) {
    return userId;
  }

  userId =
    window.prompt(
      "Podaj swoje user_id z Supabase:"
    );

  if (!userId) {

    throw new Error(
      "Brak user_id. Mimi nie może połączyć się z pamięcią."
    );

  }

  userId =
    userId.trim();

  if (!userId) {

    throw new Error(
      "user_id nie może być pusty."
    );

  }

  localStorage.setItem(
    USER_ID_STORAGE_KEY,
    userId
  );

  return userId;
}


/* =========================================================
   HELPERS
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

  if (mimi.energy <= 25) {
    return "sleepy";
  }

  if (mimi.happiness <= 30) {
    return "sad";
  }

  if (mimi.affection >= 85) {
    return "affectionate";
  }

  if (
    mimi.playfulness >= 90 &&
    mimi.happiness >= 70
  ) {
    return "playful";
  }

  if (mimi.happiness >= 85) {
    return "happy";
  }

  if (mimi.curiosity >= 92) {
    return "curious";
  }

  return "calm";
}


/* =========================================================
   MOOD LABEL
   ========================================================= */

function getMoodLabel() {

  const labels = {

    calm:
      "spokojna",

    happy:
      "szczęśliwa",

    playful:
      "psotna",

    sleepy:
      "senna",

    affectionate:
      "przywiązana",

    sad:
      "smutna",

    curious:
      "ciekawa"

  };

  return (
    labels[mimi.mood] ||
    "spokojna"
  );

}


/* =========================================================
   UPDATE MOOD
   ========================================================= */

function updateMood() {

  mimi.mood =
    calculateMood();

  elements.moodLabel.textContent =
    getMoodLabel();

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
   UPDATE STATS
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
    `${mimi.happiness}%`;

  elements.energyBar.style.width =
    `${mimi.energy}%`;

  elements.affectionBar.style.width =
    `${mimi.affection}%`;

}


/* =========================================================
   SPEECH
   ========================================================= */

function mimiSpeak(text) {

  if (!text) {
    return;
  }

  elements.speechBubble.textContent =
    text;

  elements.speechBubble.classList.remove(
    "bubble-refresh"
  );

  void elements.speechBubble.offsetWidth;

  elements.speechBubble.classList.add(
    "bubble-refresh"
  );

}


/* =========================================================
   ADD MESSAGE
   ========================================================= */

function addMessage(
  text,
  sender
) {

  const message =
    document.createElement("div");

  message.className =
    sender === "user"
      ? "message user-message"
      : "message mimi-message";

  message.textContent =
    text;

  elements.messages.appendChild(
    message
  );

  scrollMessages();

}


/* =========================================================
   SCROLL CHAT
   ========================================================= */

function scrollMessages() {

  elements.messages.scrollTop =
    elements.messages.scrollHeight;

}


/* =========================================================
   THINKING STATE
   ========================================================= */

function setThinking(
  thinking
) {

  mimi.isThinking =
    thinking;

  if (thinking) {

    mimiSpeak(
      "Hmm... chwileczkę. 👀"
    );

    elements.pet.classList.add(
      "playful"
    );

  } else {

    elements.pet.classList.remove(
      "playful"
    );

  }

}


/* =========================================================
   BACKEND ERROR MESSAGE
   ========================================================= */

function getFriendlyError(
  error,
  status
) {

  if (
    status === 429
  ) {

    return (
      "Ojej... mój mózg ma teraz chwilowy limit. 😵‍💫 " +
      "Spróbujmy za chwilkę."
    );

  }

  if (
    status === 401 ||
    status === 403
  ) {

    return (
      "Hmm... nie mogę połączyć się z moim mózgiem. 🔐"
    );

  }

  if (
    status === 404
  ) {

    return (
      "Nie mogę znaleźć mojego mózgu. 🥺"
    );

  }

  if (
    error &&
    error.message
  ) {

    console.error(
      error
    );

  }

  return (
    "Ups... coś mi się popsuło po drodze. 😿"
  );

}


/* =========================================================
   PARSE BACKEND RESPONSE
   ========================================================= */

async function parseResponse(
  response
) {

  const text =
    await response.text();

  let data;

  try {

    data =
      JSON.parse(text);

  } catch (error) {

    console.error(
      "Niepoprawna odpowiedź backendu:",
      text
    );

    throw new Error(
      "Backend zwrócił niepoprawne dane."
    );

  }

  if (
    !response.ok
  ) {

    const backendError =
      data?.error ||
      "Nieznany błąd backendu.";

    const error =
      new Error(
        typeof backendError === "string"
          ? backendError
          : JSON.stringify(backendError)
      );

    error.status =
      response.status;

    throw error;

  }

  return data;

}


/* =========================================================
   CALL MIMI BACKEND
   ========================================================= */

async function askMimi(
  message
) {

  const userId =
    getUserId();


  const body = {

    user_id:
      userId,

    message:
      message

  };


  console.log(
    "Wysyłam do Mimi:",
    {
      message
    }
  );


  const response =
    await fetch(
      MIMI_API_URL,
      {

        method:
          "POST",

        headers: {

          "Content-Type":
            "application/json"

        },

        body:
          JSON.stringify(body)

      }
    );


  return parseResponse(
    response
  );

}


/* =========================================================
   PROCESS REAL MIMI RESPONSE
   ========================================================= */

function processMimiResponse(
  data
) {

  console.log(
    "Odpowiedź Mimi:",
    data
  );


  /*
   * Backend zwraca:
   *
   * {
   *   success: true,
   *   reply: "...",
   *   conversation_id: ...,
   *   memories_used: ...,
   *   memory_candidate: ...,
   *   memory_saved: ...,
   *   model: "..."
   * }
   */


  if (
    !data ||
    data.success !== true
  ) {

    throw new Error(
      data?.error ||
      "Mimi nie zwróciła poprawnej odpowiedzi."
    );

  }


  const reply =
    typeof data.reply === "string"
      ? data.reply.trim()
      : "";


  if (!reply) {

    throw new Error(
      "Mimi zwróciła pustą odpowiedź."
    );

  }


  /*
   * Mała reakcja emocjonalna frontendu.
   *
   * Prawdziwa pamięć i logika pozostają
   * po stronie Supabase.
   */

  mimi.happiness += 2;
  mimi.affection += 1;
  mimi.curiosity += 1;
  mimi.energy -= 1;


  updateMood();
  updateStats();


  return reply;

}


/* =========================================================
   SEND MESSAGE TO REAL MIMI
   ========================================================= */

async function sendMessage(
  text
) {

  const cleanText =
    text.trim();


  if (
    !cleanText ||
    mimi.isBusy
  ) {

    return;

  }


  mimi.isBusy =
    true;


  addMessage(
    cleanText,
    "user"
  );


  elements.messageInput.value =
    "";

  elements.messageInput.disabled =
    true;


  setThinking(
    true
  );


  try {

    const data =
      await askMimi(
        cleanText
      );


    const reply =
      processMimiResponse(
        data
      );


    /*
     * Naturalne opóźnienie,
     * żeby Mimi nie odpowiadała
     * nienaturalnie natychmiast.
     */

    await wait(
      250 +
      Math.min(
        1000,
        reply.length * 8
      )
    );


    addMessage(
      reply,
      "mimi"
    );


    mimiSpeak(
      reply
    );


  } catch (error) {

    console.error(
      "Błąd komunikacji z Mimi:",
      error
    );


    const friendly =
      getFriendlyError(
        error,
        error.status
      );


    addMessage(
      friendly,
      "mimi"
    );


    mimiSpeak(
      friendly
    );


  } finally {

    setThinking(
      false
    );


    elements.messageInput.disabled =
      false;

    elements.messageInput.focus();


    mimi.isBusy =
      false;

  }

}


/* =========================================================
   WAIT
   ========================================================= */

function wait(
  milliseconds
) {

  return new Promise(
    function(resolve) {

      setTimeout(
        resolve,
        milliseconds
      );

    }
  );

}


/* =========================================================
   PET MIMI
   ========================================================= */

function petMimi() {

  if (
    mimi.isBusy
  ) {

    return;

  }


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


  mimiSpeak(
    randomItem([
      "Mmm... lubię to. 💕",
      "Hehe, głaszczesz mnie!",
      "Ooo... jeszcze chwilkę. :3",
      "To było miłe. 🥺",
      "Dobra, możesz jeszcze raz."
    ])
  );

}


/* =========================================================
   PLAY
   ========================================================= */

function playWithMimi() {

  if (
    mimi.isBusy
  ) {

    return;

  }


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


  mimiSpeak(
    randomItem([
      "Hahaha! Jeszcze!",
      "Okej, teraz moja kolej! 😈",
      "Hehehe, ale zabawa!",
      "Nie myśl, że wygrasz. >:3",
      "Dobraaa! Bawimy się!"
    ])
  );

}


/* =========================================================
   TALK BUTTON
   ========================================================= */

function openChat() {

  elements.chat.scrollIntoView({
    behavior:
      "smooth",

    block:
      "center"
  });


  elements.messageInput.focus();


  mimiSpeak(
    "No dobra, słucham Cię. 👀"
  );

}


/* =========================================================
   CHAT FORM
   ========================================================= */

elements.chatForm.addEventListener(
  "submit",
  function(event) {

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
   CLICK DIRECTLY ON MIMI
   ========================================================= */

elements.pet.addEventListener(
  "click",
  petMimi
);


/* =========================================================
   SETTINGS
   ========================================================= */

elements.settingsButton.addEventListener(
  "click",
  function() {

    mimiSpeak(
      "Ustawienia jeszcze budujemy. :3"
    );

  }
);


/* =========================================================
   BACKGROUND STATE
   ========================================================= */

function backgroundNeeds() {

  if (
    mimi.isBusy
  ) {

    return;

  }


  mimi.energy -= 0.1;
  mimi.happiness -= 0.01;
  mimi.curiosity += 0.02;


  updateMood();
  updateStats();

}


/* =========================================================
   INITIALIZE
   ========================================================= */

function initializeMimi() {

  updateMood();
  updateStats();


  mimiSpeak(
    "Hej! To ja, Mimi! 🌸"
  );

}


initializeMimi();


/* =========================================================
   SLOW BACKGROUND UPDATE
   ========================================================= */

setInterval(
  backgroundNeeds,
  30000
);

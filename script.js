const STORAGE_KEY_HARD_WORDS = "german_antonyms_hard_words_v1";
let memoryHardWords = new Set();

function isStorageAvailable() {
  try {
    const testKey = "__storage_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
}

const canUseStorage = isStorageAvailable();

function loadHardWordIndices() {
  const maxLen = Array.isArray(window.antonymsDatabase) ? window.antonymsDatabase.length : 0;
  if (!canUseStorage) return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_HARD_WORDS);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < maxLen)
    );
  } catch (e) {
    return new Set();
  }
}

function getHardWordSet() {
  return canUseStorage ? persistedHardWords : memoryHardWords;
}

function saveHardWordSet(set) {
  if (!canUseStorage) {
    memoryHardWords = new Set(set);
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY_HARD_WORDS, JSON.stringify([...set]));
  } catch (e) {
    memoryHardWords = new Set(set);
  }
}

const persistedHardWords = loadHardWordIndices();
let onlyHardMode = false;
let currentIndex = 0;

let isAutoPlaying = false;
let autoToken = 0;

// Элементы DOM
const card = document.getElementById("flashcard");
const counterEl = document.getElementById("card-counter");
const hintTextEl = document.getElementById("hint-text");
const headerFront = document.getElementById("header-front");
const headerBack = document.getElementById("header-back");
const autoBtn = document.getElementById("autoBtn");
const hardFilterBtn = document.getElementById("hardFilterBtn");

// Чекбоксы и контейнеры «Сложное слово»
const hardBoxFront = document.getElementById("hard-box-front");
const hardBoxBack = document.getElementById("hard-box-back");
const hardCheckboxFront = document.getElementById("hard-checkbox-front");
const hardCheckboxBack = document.getElementById("hard-checkbox-back");

// Лицевая сторона
const frontDeVerb = document.getElementById("front-de-verb");
const frontDeSentence = document.getElementById("front-de-sentence");
const frontRuVerb = document.getElementById("front-ru-verb");
const frontRuSentence = document.getElementById("front-ru-sentence");
const speakFrontBtn = document.getElementById("speak-front");

// Обратная сторона
const backDeVerb = document.getElementById("back-de-verb");
const backDeSentence = document.getElementById("back-de-sentence");
const backRuVerb = document.getElementById("back-ru-verb");
const backRuSentence = document.getElementById("back-ru-sentence");
const speakBackBtn = document.getElementById("speak-back");

// Настройки пауз (в миллисекундах)
const TIMINGS = {
  afterResetFlip: 750,
  beforeFlip: 1000,
  flipAnimation: 900,
  afterFlipBeforeSpeak: 500,
  beforeNextCard: 1400
};

function getActiveIndices() {
  const db = window.antonymsDatabase || [];
  const hardSet = getHardWordSet();
  if (!onlyHardMode) {
    return db.map((_, idx) => idx);
  }
  return [...hardSet].sort((a, b) => a - b);
}

function updateHardFilterButton() {
  if (!hardFilterBtn) return;
  const count = getHardWordSet().size;
  hardFilterBtn.textContent = onlyHardMode
    ? `★ Только сложные (${count})`
    : `★ Сложные (${count})`;
  hardFilterBtn.classList.toggle("active", onlyHardMode);

  if (hintTextEl) {
    hintTextEl.textContent = onlyHardMode
      ? "Режим сложных слов: кликните по голубой плашке для переворота ↔"
      : "Нажмите на голубую плашку со словом, чтобы перевернуть карточку ↔";
  }
}

function syncHardCheckboxes(index) {
  const isHard = getHardWordSet().has(index);
  if (hardCheckboxFront) hardCheckboxFront.checked = isHard;
  if (hardCheckboxBack) hardCheckboxBack.checked = isHard;
}

function setHardWordState(index, checked) {
  const hardSet = getHardWordSet();
  if (checked) {
    hardSet.add(index);
  } else {
    hardSet.delete(index);
  }
  saveHardWordSet(hardSet);
  syncHardCheckboxes(currentIndex);
  updateHardFilterButton();

  if (onlyHardMode && !checked) {
    const active = getActiveIndices();
    if (active.length === 0) {
      onlyHardMode = false;
      updateHardFilterButton();
      renderCard(currentIndex);
    } else if (!active.includes(currentIndex)) {
      currentIndex = active[0];
      renderCard(currentIndex);
    } else {
      const pos = active.indexOf(currentIndex);
      counterEl.textContent = `Сложное слово ${pos + 1} из ${active.length}`;
    }
  }
}

function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}

function stopSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function updateAutoButton() {
  if (!autoBtn) return;
  if (isAutoPlaying) {
    autoBtn.textContent = "⏹ Стоп";
    autoBtn.classList.add("active");
  } else {
    autoBtn.textContent = "▶ Авто";
    autoBtn.classList.remove("active");
  }
}

function stopAutoMode({ cancelSpeech = true } = {}) {
  autoToken += 1;
  isAutoPlaying = false;
  updateAutoButton();
  if (cancelSpeech) {
    stopSpeech();
  }
}

function sleep(ms, token) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      resolve(token === autoToken);
    }, ms);

    const checkInterval = setInterval(() => {
      if (token !== autoToken) {
        clearTimeout(timer);
        clearInterval(checkInterval);
        resolve(false);
      }
    }, 50);

    setTimeout(() => clearInterval(checkInterval), ms + 60);
  });
}

function speakSideAndWait(verb, sentenceHtml, token) {
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window)) {
      resolve(false);
      return;
    }

    if (token !== autoToken) {
      resolve(false);
      return;
    }

    stopSpeech();

    const cleanSentence = stripHtml(sentenceHtml);
    let finished = false;

    const done = (ok) => {
      if (finished) return;
      finished = true;
      clearInterval(abortWatcher);
      resolve(ok);
    };

    const abortWatcher = setInterval(() => {
      if (token !== autoToken) {
        stopSpeech();
        done(false);
      }
    }, 60);

    const verbUtterance = new SpeechSynthesisUtterance(verb);
    verbUtterance.lang = "de-DE";
    verbUtterance.rate = 0.75;

    const sentenceUtterance = new SpeechSynthesisUtterance(cleanSentence);
    sentenceUtterance.lang = "de-DE";
    sentenceUtterance.rate = 0.85;

    verbUtterance.onerror = () => done(false);
    sentenceUtterance.onerror = () => done(false);

    verbUtterance.onend = () => {
      if (token !== autoToken) {
        done(false);
        return;
      }
      setTimeout(() => {
        if (token !== autoToken) {
          done(false);
          return;
        }
        window.speechSynthesis.speak(sentenceUtterance);
      }, 350);
    };

    sentenceUtterance.onend = () => {
      done(token === autoToken);
    };

    window.speechSynthesis.speak(verbUtterance);
  });
}

function speakGerman(verb, sentenceHtml) {
  if (!("speechSynthesis" in window)) {
    alert("Ваш браузер не поддерживает синтез речи.");
    return;
  }

  stopSpeech();

  const cleanSentence = stripHtml(sentenceHtml);

  const verbUtterance = new SpeechSynthesisUtterance(verb);
  verbUtterance.lang = "de-DE";
  verbUtterance.rate = 0.75;

  const sentenceUtterance = new SpeechSynthesisUtterance(cleanSentence);
  sentenceUtterance.lang = "de-DE";
  sentenceUtterance.rate = 0.85;

  verbUtterance.onend = () => {
    setTimeout(() => {
      window.speechSynthesis.speak(sentenceUtterance);
    }, 350);
  };

  window.speechSynthesis.speak(verbUtterance);
}

function renderCard(index) {
  const db = window.antonymsDatabase || [];
  stopSpeech();
  card.classList.remove("flipped");

  const item = db[index];
  if (!item) return;

  frontDeVerb.textContent = item.front.de;
  frontDeSentence.innerHTML = item.front.deSentence;
  frontRuVerb.textContent = item.front.ru;
  frontRuSentence.textContent = item.front.ruSentence;

  backDeVerb.textContent = item.back.de;
  backDeSentence.innerHTML = item.back.deSentence;
  backRuVerb.textContent = item.back.ru;
  backRuSentence.textContent = item.back.ruSentence;

  syncHardCheckboxes(index);

  if (onlyHardMode) {
    const active = getActiveIndices();
    const pos = active.indexOf(index);
    counterEl.textContent = `Сложное слово ${pos + 1} из ${active.length}`;
  } else {
    counterEl.textContent = `Карточка ${index + 1} из ${db.length}`;
  }
}

function stepCard(delta) {
  const active = getActiveIndices();
  if (active.length === 0) return;

  let pos = active.indexOf(currentIndex);
  if (pos === -1) {
    currentIndex = active[0];
  } else {
    pos = (pos + delta + active.length) % active.length;
    currentIndex = active[pos];
  }
  renderCard(currentIndex);
}

async function runAutoLoop(token) {
  const db = window.antonymsDatabase || [];
  while (isAutoPlaying && token === autoToken) {
    const active = getActiveIndices();
    if (active.length === 0) break;

    if (!active.includes(currentIndex)) {
      currentIndex = active[0];
      renderCard(currentIndex);
    }

    const item = db[currentIndex];
    if (!item) break;

    if (card.classList.contains("flipped")) {
      card.classList.remove("flipped");
      const okReset = await sleep(TIMINGS.afterResetFlip, token);
      if (!okReset) return;
    }

    const okFront = await speakSideAndWait(item.front.de, item.front.deSentence, token);
    if (!okFront) return;

    const okBeforeFlip = await sleep(TIMINGS.beforeFlip, token);
    if (!okBeforeFlip) return;

    card.classList.add("flipped");
    const okFlipAnim = await sleep(TIMINGS.flipAnimation, token);
    if (!okFlipAnim) return;

    const okAfterFlip = await sleep(TIMINGS.afterFlipBeforeSpeak, token);
    if (!okAfterFlip) return;

    const okBack = await speakSideAndWait(item.back.de, item.back.deSentence, token);
    if (!okBack) return;

    const okBeforeNext = await sleep(TIMINGS.beforeNextCard, token);
    if (!okBeforeNext) return;

    const updatedActive = getActiveIndices();
    if (updatedActive.length === 0) break;
    const pos = updatedActive.indexOf(currentIndex);
    const nextPos = pos === -1 ? 0 : (pos + 1) % updatedActive.length;
    currentIndex = updatedActive[nextPos];
    renderCard(currentIndex);
  }

  stopAutoMode({ cancelSpeech: false });
}

function toggleAutoMode() {
  if (isAutoPlaying) {
    stopAutoMode({ cancelSpeech: true });
    return;
  }

  if (!("speechSynthesis" in window)) {
    alert("Ваш браузер не поддерживает синтез речи.");
    return;
  }

  const active = getActiveIndices();
  if (active.length === 0) {
    alert("Список сложных слов пуст.");
    return;
  }

  autoToken += 1;
  const currentToken = autoToken;
  isAutoPlaying = true;
  updateAutoButton();
  runAutoLoop(currentToken);
}

function toggleCardFlip() {
  stopAutoMode({ cancelSpeech: true });
  card.classList.toggle("flipped");
}

headerFront.addEventListener("click", toggleCardFlip);
headerBack.addEventListener("click", toggleCardFlip);

hardBoxFront.addEventListener("click", (e) => {
  e.stopPropagation();
  if (e.target !== hardCheckboxFront) {
    hardCheckboxFront.checked = !hardCheckboxFront.checked;
    setHardWordState(currentIndex, hardCheckboxFront.checked);
  }
});

hardBoxBack.addEventListener("click", (e) => {
  e.stopPropagation();
  if (e.target !== hardCheckboxBack) {
    hardCheckboxBack.checked = !hardCheckboxBack.checked;
    setHardWordState(currentIndex, hardCheckboxBack.checked);
  }
});

hardCheckboxFront.addEventListener("change", (e) => {
  e.stopPropagation();
  setHardWordState(currentIndex, e.target.checked);
});

hardCheckboxBack.addEventListener("change", (e) => {
  e.stopPropagation();
  setHardWordState(currentIndex, e.target.checked);
});

speakFrontBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  stopAutoMode({ cancelSpeech: true });
  const item = (window.antonymsDatabase || [])[currentIndex];
  if (item) speakGerman(item.front.de, item.front.deSentence);
});

speakBackBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  stopAutoMode({ cancelSpeech: true });
  const item = (window.antonymsDatabase || [])[currentIndex];
  if (item) speakGerman(item.back.de, item.back.deSentence);
});

hardFilterBtn.addEventListener("click", () => {
  stopAutoMode({ cancelSpeech: true });

  if (!onlyHardMode) {
    if (getHardWordSet().size === 0) {
      alert("Список сложных слов пока пуст. Отметьте чекбокс «Сложное слово» на нужных карточках.");
      return;
    }
    onlyHardMode = true;
    const hardList = getActiveIndices();
    if (!hardList.includes(currentIndex)) {
      currentIndex = hardList[0];
    }
  } else {
    onlyHardMode = false;
  }

  updateHardFilterButton();
  renderCard(currentIndex);
});

if (autoBtn) {
  autoBtn.addEventListener("click", toggleAutoMode);
}

document.getElementById("nextBtn").addEventListener("click", () => {
  stopAutoMode({ cancelSpeech: true });
  stepCard(1);
});

document.getElementById("prevBtn").addEventListener("click", () => {
  stopAutoMode({ cancelSpeech: true });
  stepCard(-1);
});

document.getElementById("randomBtn").addEventListener("click", () => {
  stopAutoMode({ cancelSpeech: true });
  const active = getActiveIndices();
  if (active.length <= 1) return;

  let nextIdx;
  do {
    nextIdx = active[Math.floor(Math.random() * active.length)];
  } while (nextIdx === currentIndex);

  currentIndex = nextIdx;
  renderCard(currentIndex);
});

updateHardFilterButton();
updateAutoButton();
renderCard(currentIndex);
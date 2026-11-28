const STORAGE_KEY_HARD_WORDS = "german_antonyms_hard_words_v1";
let memoryHardWords = new Set();

function getDb() {
  if (typeof antonymsDatabase !== "undefined" && Array.isArray(antonymsDatabase)) {
    return antonymsDatabase;
  }
  if (Array.isArray(window.antonymsDatabase)) {
    return window.antonymsDatabase;
  }
  return [];
}

function isStorageAvailable() {
  try {
    const key = "__de_antonyms_test__";
    window.localStorage.setItem(key, "1");
    window.localStorage.removeItem(key);
    return true;
  } catch (e) {
    return false;
  }
}

const canUseStorage = isStorageAvailable();

function loadHardWordIndices() {
  const maxLen = getDb().length;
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
const counterPrefixEl = document.getElementById("counter-prefix");
const counterSuffixEl = document.getElementById("counter-suffix");
const cardNumberInput = document.getElementById("card-number-input");
const hintTextEl = document.getElementById("hint-text");
const headerFront = document.getElementById("header-front");
const headerBack = document.getElementById("header-back");
const levelBadgeFront = document.getElementById("level-badge-front");
const levelBadgeBack = document.getElementById("level-badge-back");
const autoBtn = document.getElementById("autoBtn");
const hardFilterBtn = document.getElementById("hardFilterBtn");

const hardBoxFront = document.getElementById("hard-box-front");
const hardBoxBack = document.getElementById("hard-box-back");
const hardCheckboxFront = document.getElementById("hard-checkbox-front");
const hardCheckboxBack = document.getElementById("hard-checkbox-back");

const frontDeVerb = document.getElementById("front-de-verb");
const frontDeSentence = document.getElementById("front-de-sentence");
const frontRuVerb = document.getElementById("front-ru-verb");
const frontRuSentence = document.getElementById("front-ru-sentence");
const speakFrontBtn = document.getElementById("speak-front");

const backDeVerb = document.getElementById("back-de-verb");
const backDeSentence = document.getElementById("back-de-sentence");
const backRuVerb = document.getElementById("back-ru-verb");
const backRuSentence = document.getElementById("back-ru-sentence");
const speakBackBtn = document.getElementById("speak-back");

// Паузы авторежима (в миллисекундах)
const TIMINGS = {
  afterResetFlip: 750,
  beforeFlip: 2800,
  flipAnimation: 900,
  afterFlipBeforeSpeak: 900,
  beforeNextCard: 1400
};

// Скорость произношения (1.0 — стандартная)
const SPEECH_RATES = {
  verb: 0.55,
  sentence: 0.55
};

function setStatusNotice(text) {
  if (hintTextEl) {
    hintTextEl.textContent = text;
  }
}

function updateLevelBadges(level) {
  const normalized = ["A1", "A2", "B1", "B2"].includes(level) ? level : "A2";
  const cssClass = `level-${normalized.toLowerCase()}`;

  [levelBadgeFront, levelBadgeBack].forEach((badge) => {
    if (!badge) return;
    badge.textContent = normalized;
    badge.className = `level-badge ${cssClass}`;
  });
}

function getActiveIndices() {
  const db = getDb();
  const hardSet = getHardWordSet();
  if (onlyHardMode && hardSet.size > 0) {
    return [...hardSet].filter((idx) => idx >= 0 && idx < db.length).sort((a, b) => a - b);
  }
  return db.map((_, idx) => idx);
}

function updateCounterDisplay(index) {
  const db = getDb();
  if (db.length === 0) return;

  if (onlyHardMode) {
    const active = getActiveIndices();
    const pos = active.indexOf(index);
    if (pos !== -1) {
      if (counterPrefixEl) counterPrefixEl.textContent = "Сложное слово";
      if (cardNumberInput) cardNumberInput.value = String(pos + 1);
      if (counterSuffixEl) counterSuffixEl.textContent = `из ${active.length}`;
      return;
    }
  }

  if (counterPrefixEl) counterPrefixEl.textContent = "Карточка";
  if (cardNumberInput) cardNumberInput.value = String(index + 1);
  if (counterSuffixEl) counterSuffixEl.textContent = `из ${db.length}`;
}

function updateHardFilterButton() {
  if (!hardFilterBtn) return;
  const count = getHardWordSet().size;
  hardFilterBtn.textContent = onlyHardMode
    ? `★ Только сложные (${count})`
    : `★ Сложные (${count})`;
  hardFilterBtn.classList.toggle("active", onlyHardMode);

  setStatusNotice(
    onlyHardMode
      ? "Режим сложных слов: кликните по голубой плашке для переворота ↔"
      : "Нажмите на голубую плашку со словом, чтобы перевернуть карточку ↔"
  );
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
    const hardList = [...hardSet].sort((a, b) => a - b);
    if (hardList.length === 0) {
      onlyHardMode = false;
      updateHardFilterButton();
      renderCard(currentIndex);
    } else if (!hardList.includes(currentIndex)) {
      currentIndex = hardList[0];
      renderCard(currentIndex);
    } else {
      updateCounterDisplay(currentIndex);
    }
  }
}

function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html || "";
  return tmp.textContent || tmp.innerText || "";
}

function stopSpeech() {
  try {
    if ("speechSynthesis" in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    }
  } catch (e) {
    // игнорируем сбои speechSynthesis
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
    if (!("speechSynthesis" in window) || token !== autoToken) {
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
    verbUtterance.rate = SPEECH_RATES.verb;

    const sentenceUtterance = new SpeechSynthesisUtterance(cleanSentence);
    sentenceUtterance.lang = "de-DE";
    sentenceUtterance.rate = SPEECH_RATES.sentence;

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
    setStatusNotice("Озвучка недоступна в этом браузере");
    return;
  }

  stopSpeech();

  const cleanSentence = stripHtml(sentenceHtml);

  const verbUtterance = new SpeechSynthesisUtterance(verb);
  verbUtterance.lang = "de-DE";
  verbUtterance.rate = SPEECH_RATES.verb;

  const sentenceUtterance = new SpeechSynthesisUtterance(cleanSentence);
  sentenceUtterance.lang = "de-DE";
  sentenceUtterance.rate = SPEECH_RATES.sentence;

  verbUtterance.onend = () => {
    setTimeout(() => {
      window.speechSynthesis.speak(sentenceUtterance);
    }, 350);
  };

  window.speechSynthesis.speak(verbUtterance);
}

function renderCard(index) {
  const db = getDb();
  if (db.length === 0) return;

  const safeIndex = ((index % db.length) + db.length) % db.length;
  currentIndex = safeIndex;

  if (card) card.classList.remove("flipped");

  const item = db[safeIndex];
  if (!item) return;

  updateLevelBadges(item.level);

  if (frontDeVerb) frontDeVerb.textContent = item.front.de;
  if (frontDeSentence) frontDeSentence.innerHTML = item.front.deSentence;
  if (frontRuVerb) frontRuVerb.textContent = item.front.ru;
  if (frontRuSentence) frontRuSentence.textContent = item.front.ruSentence;

  if (backDeVerb) backDeVerb.textContent = item.back.de;
  if (backDeSentence) backDeSentence.innerHTML = item.back.deSentence;
  if (backRuVerb) backRuVerb.textContent = item.back.ru;
  if (backRuSentence) backRuSentence.textContent = item.back.ruSentence;

  syncHardCheckboxes(safeIndex);
  updateCounterDisplay(safeIndex);
}

function jumpToInputCard() {
  const db = getDb();
  if (db.length === 0 || !cardNumberInput) return;

  const rawValue = cardNumberInput.value.trim();
  const num = parseInt(rawValue, 10);

  if (Number.isNaN(num)) {
    updateCounterDisplay(currentIndex);
    return;
  }

  stopAutoMode({ cancelSpeech: false });

  if (onlyHardMode) {
    const active = getActiveIndices();
    if (active.length === 0) {
      updateCounterDisplay(currentIndex);
      return;
    }
    const clampedPos = Math.min(Math.max(num, 1), active.length) - 1;
    currentIndex = active[clampedPos];
    renderCard(currentIndex);
    return;
  }

  const clampedIndex = Math.min(Math.max(num, 1), db.length) - 1;
  currentIndex = clampedIndex;
  renderCard(currentIndex);
}

if (cardNumberInput) {
  cardNumberInput.addEventListener("focus", () => {
    cardNumberInput.select();
  });

  cardNumberInput.addEventListener("input", () => {
    cardNumberInput.value = cardNumberInput.value.replace(/\D+/g, "");
  });

  cardNumberInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      jumpToInputCard();
      cardNumberInput.blur();
    } else if (e.key === "Escape") {
      updateCounterDisplay(currentIndex);
      cardNumberInput.blur();
    }
  });

  cardNumberInput.addEventListener("blur", () => {
    jumpToInputCard();
  });
}

function stepCard(delta) {
  const db = getDb();
  if (db.length === 0) return;

  const active = getActiveIndices();
  if (active.length === 0) {
    currentIndex = (currentIndex + delta + db.length) % db.length;
    renderCard(currentIndex);
    return;
  }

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
  const db = getDb();
  while (isAutoPlaying && token === autoToken) {
    const active = getActiveIndices();
    if (active.length === 0) break;

    if (!active.includes(currentIndex)) {
      currentIndex = active[0];
      renderCard(currentIndex);
    }

    const item = db[currentIndex];
    if (!item) break;

    if (card && card.classList.contains("flipped")) {
      card.classList.remove("flipped");
      const okReset = await sleep(TIMINGS.afterResetFlip, token);
      if (!okReset) return;
    }

    const okFront = await speakSideAndWait(item.front.de, item.front.deSentence, token);
    if (!okFront) return;

    const okBeforeFlip = await sleep(TIMINGS.beforeFlip, token);
    if (!okBeforeFlip) return;

    if (card) card.classList.add("flipped");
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
    setStatusNotice("Озвучка недоступна в этом браузере");
    return;
  }

  if (onlyHardMode && getHardWordSet().size === 0) {
    onlyHardMode = false;
    updateHardFilterButton();
    setStatusNotice("Сложных слов нет — авторежим запущен по всем карточкам");
  }

  autoToken += 1;
  const currentToken = autoToken;
  isAutoPlaying = true;
  updateAutoButton();
  runAutoLoop(currentToken);
}

function toggleCardFlip() {
  stopAutoMode({ cancelSpeech: true });
  if (card) card.classList.toggle("flipped");
}

if (headerFront) headerFront.addEventListener("click", toggleCardFlip);
if (headerBack) headerBack.addEventListener("click", toggleCardFlip);

if (hardBoxFront) {
  hardBoxFront.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target !== hardCheckboxFront && hardCheckboxFront) {
      hardCheckboxFront.checked = !hardCheckboxFront.checked;
      setHardWordState(currentIndex, hardCheckboxFront.checked);
    }
  });
}

if (hardBoxBack) {
  hardBoxBack.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target !== hardCheckboxBack && hardCheckboxBack) {
      hardCheckboxBack.checked = !hardCheckboxBack.checked;
      setHardWordState(currentIndex, hardCheckboxBack.checked);
    }
  });
}

if (hardCheckboxFront) {
  hardCheckboxFront.addEventListener("change", (e) => {
    e.stopPropagation();
    setHardWordState(currentIndex, e.target.checked);
  });
}

if (hardCheckboxBack) {
  hardCheckboxBack.addEventListener("change", (e) => {
    e.stopPropagation();
    setHardWordState(currentIndex, e.target.checked);
  });
}

if (speakFrontBtn) {
  speakFrontBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stopAutoMode({ cancelSpeech: true });
    const item = getDb()[currentIndex];
    if (item) speakGerman(item.front.de, item.front.deSentence);
  });
}

if (speakBackBtn) {
  speakBackBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stopAutoMode({ cancelSpeech: true });
    const item = getDb()[currentIndex];
    if (item) speakGerman(item.back.de, item.back.deSentence);
  });
}

if (hardFilterBtn) {
  hardFilterBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: true });

    if (!onlyHardMode) {
      if (getHardWordSet().size === 0) {
        setStatusNotice("Список сложных слов пока пуст — отметьте чекбокс на нужной карточке");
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
}

if (autoBtn) {
  autoBtn.addEventListener("click", toggleAutoMode);
}

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const randomBtn = document.getElementById("randomBtn");

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: false });
    stepCard(1);
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: false });
    stepCard(-1);
  });
}

if (randomBtn) {
  randomBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: false });
    const active = getActiveIndices();
    if (active.length <= 1) return;

    let nextIdx;
    do {
      nextIdx = active[Math.floor(Math.random() * active.length)];
    } while (nextIdx === currentIndex);

    currentIndex = nextIdx;
    renderCard(currentIndex);
  });
}

updateHardFilterButton();
updateAutoButton();
renderCard(currentIndex);
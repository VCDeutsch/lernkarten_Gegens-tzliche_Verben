// Ключ для сохранения списка сложных слов в localStorage браузера
const STORAGE_KEY_HARD_WORDS = "german_antonyms_hard_words_v1";

// Резервное хранилище в памяти на случай, если localStorage недоступен (например, в строгом приватном режиме)
let memoryHardWords = new Set();

/**
 * Безопасно получает массив карточек из глобальной переменной antonymsDatabase.
 */
function getDb() {
  if (
    typeof antonymsDatabase !== "undefined" &&
    Array.isArray(antonymsDatabase)
  ) {
    return antonymsDatabase;
  }
  if (Array.isArray(window.antonymsDatabase)) {
    return window.antonymsDatabase;
  }
  return [];
}

/**
 * Проверяет доступность localStorage.
 */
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

/**
 * Загружает сохранённые индексы сложных карточек и отсеивает некорректные значения.
 */
function loadHardWordIndices() {
  const maxLen = getDb().length;
  if (!canUseStorage) return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_HARD_WORDS);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < maxLen),
    );
  } catch (e) {
    return new Set();
  }
}

/**
 * Возвращает активный Set со сложными словами.
 */
function getHardWordSet() {
  return canUseStorage ? persistedHardWords : memoryHardWords;
}

/**
 * Сохраняет Set со сложными словами в localStorage или в память.
 */
function saveHardWordSet(set) {
  if (!canUseStorage) {
    memoryHardWords = new Set(set);
    return;
  }
  try {
    window.localStorage.setItem(
      STORAGE_KEY_HARD_WORDS,
      JSON.stringify([...set]),
    );
  } catch (e) {
    memoryHardWords = new Set(set);
  }
}

const persistedHardWords = loadHardWordIndices();

// Состояние навигации и режимов работы приложения
let onlyHardMode = false;
let currentIndex = 0;

let isAutoPlaying = false;
let autoToken = 0; // Токен цикла авторежима для мгновенной остановки при переключении
let speechToken = 0; // Токен текущей последовательности озвучки (кнопка или авторежим)
let activeAutoRange = null; // Конфигурация диапазона для текущего цикла авторежима

// Получение ссылок на элементы DOM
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

const autoRangeBox = document.getElementById("autoRangeBox");
const autoStartInput = document.getElementById("autoStartInput");
const autoEndInput = document.getElementById("autoEndInput");
const autoStartConfirmBtn = document.getElementById("autoStartConfirmBtn");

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

// Настройки пауз (в миллисекундах)
const TIMINGS = {
  betweenSpeechItems: 650, // Пауза между каждым произнесённым элементом / повтором
  afterResetFlip: 750, // Пауза после возврата карточки на лицевую сторону в авторежиме
  beforeFlip: 1200, // Пауза после завершения озвучки лицевой стороны перед переворотом
  flipAnimation: 900, // Время проигрывания 3D-анимации переворота карточки
  afterFlipBeforeSpeak: 700, // Пауза после переворота перед началом озвучки обратной стороны
  beforeNextCard: 1300, // Пауза после озвучки обратной стороны перед переходом к следующей карточке
};

// Сколько раз повторять немецкие слова и предложения; русские произносятся 1 раз
const REPEAT_COUNT = 2;

// Скорость речи для немецкого и русского языков (1.0 — обычная скорость)
const SPEECH_RATES = {
  deVerb: 0.65,
  ruVerb: 0.85,
  deSentence: 0.65,
  ruSentence: 0.85,
};

/**
 * Обновляет строку подсказки / статуса над карточкой.
 */
function setStatusNotice(text) {
  if (hintTextEl) {
    hintTextEl.textContent = text;
  }
}

/**
 * Обновляет бейдж уровня CEFR (A1, A2, B1, B2) на обеих сторонах карточки.
 */
function updateLevelBadges(level) {
  const normalized = ["A1", "A2", "B1", "B2"].includes(level) ? level : "A2";
  const cssClass = `level-${normalized.toLowerCase()}`;

  [levelBadgeFront, levelBadgeBack].forEach((badge) => {
    if (!badge) return;
    badge.textContent = normalized;
    badge.className = `level-badge ${cssClass}`;
  });
}

/**
 * Возвращает массив индексов карточек в зависимости от активного фильтра (все или только сложные).
 */
function getActiveIndices() {
  const db = getDb();
  const hardSet = getHardWordSet();
  if (onlyHardMode && hardSet.size > 0) {
    return [...hardSet]
      .filter((idx) => idx >= 0 && idx < db.length)
      .sort((a, b) => a - b);
  }
  return db.map((_, idx) => idx);
}

/**
 * Обновляет счётчик ("Карточка X из Y" или "Сложное слово X из Y").
 */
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

/**
 * Обновляет внешний вид кнопки фильтра сложных слов.
 */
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
      : "Нажмите на голубую плашку со словом, чтобы перевернуть карточку ↔",
  );
}

/**
 * Синхронизирует состояние чекбоксов на лицевой и обратной сторонах текущей карточки.
 */
function syncHardCheckboxes(index) {
  const isHard = getHardWordSet().has(index);
  if (hardCheckboxFront) hardCheckboxFront.checked = isHard;
  if (hardCheckboxBack) hardCheckboxBack.checked = isHard;
}

/**
 * Сохраняет или снимает отметку «Сложное слово» для карточки по индексу.
 */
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

/**
 * Удаляет HTML-теги (например, <span class="verb-red">...</span>) из строки примера.
 */
function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html || "";
  return tmp.textContent || tmp.innerText || "";
}

/**
 * Останавливает текущее воспроизведение речи и увеличивает speechToken,
 * чтобы все ожидающие таймеры и шаги озвучки прервались.
 */
function stopSpeech() {
  speechToken += 1;
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  } catch (e) {
    // Игнорируем возможные ошибки синтезатора речи в браузере
  }
}

/**
 * Обновляет текст и стиль кнопки «Авто» / «Стоп».
 */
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

function showAutoRangePanel() {
  if (!autoRangeBox) return;
  autoRangeBox.hidden = false;
  if (autoStartInput) {
    autoStartInput.focus();
    autoStartInput.select();
  }
}

function hideAutoRangePanel() {
  if (!autoRangeBox) return;
  autoRangeBox.hidden = true;
}

/**
 * Полностью останавливает авторежим; при необходимости отменяет озвучку.
 */
function stopAutoMode({ cancelSpeech = true, hidePanel = false } = {}) {
  autoToken += 1;
  isAutoPlaying = false;
  activeAutoRange = null;
  if (hidePanel) {
    hideAutoRangePanel();
  }
  updateAutoButton();
  if (cancelSpeech) {
    stopSpeech();
  }
}

/**
 * Универсальная пауза на заданное число миллисекунд с проверкой актуальности токенов.
 */
function waitPause(ms, expectedAutoToken = null, expectedSpeechToken = null) {
  return new Promise((resolve) => {
    const isStillValid = () => {
      if (expectedAutoToken !== null && expectedAutoToken !== autoToken)
        return false;
      if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken)
        return false;
      return true;
    };

    if (!isStillValid()) {
      resolve(false);
      return;
    }

    const timer = setTimeout(() => {
      clearInterval(watcher);
      resolve(isStillValid());
    }, ms);

    const watcher = setInterval(() => {
      if (!isStillValid()) {
        clearTimeout(timer);
        clearInterval(watcher);
        resolve(false);
      }
    }, 50);
  });
}

/**
 * Подбирает подходящий голос из установленных в браузере под язык ('de-DE' или 'ru-RU').
 */
function findVoiceForLang(langCode) {
  try {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!Array.isArray(voices) || voices.length === 0) return null;

    const normalizedTarget = langCode.toLowerCase();
    const shortPrefix = normalizedTarget.split("-")[0];

    const exactMatch = voices.find(
      (v) => v.lang && v.lang.toLowerCase() === normalizedTarget,
    );
    if (exactMatch) return exactMatch;

    const prefixMatch = voices.find(
      (v) => v.lang && v.lang.toLowerCase().startsWith(shortPrefix),
    );
    return prefixMatch || null;
  } catch (e) {
    return null;
  }
}

/**
 * Произносит одну фразу на указанном языке и ждёт окончания произнесения.
 */
function speakSinglePhrase(
  text,
  lang,
  rate,
  expectedAutoToken,
  expectedSpeechToken,
) {
  return new Promise((resolve) => {
    const cleanText = String(text || "").trim();
    if (!cleanText) {
      resolve(true);
      return;
    }

    if (!("speechSynthesis" in window)) {
      resolve(false);
      return;
    }

    const isStillValid = () => {
      if (expectedAutoToken !== null && expectedAutoToken !== autoToken)
        return false;
      if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken)
        return false;
      return true;
    };

    if (!isStillValid()) {
      resolve(false);
      return;
    }

    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearInterval(abortWatcher);
      resolve(result);
    };

    const abortWatcher = setInterval(() => {
      if (!isStillValid()) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {
          // игнорируем
        }
        finish(false);
      }
    }, 50);

    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = lang;
      utterance.rate = rate;

      const matchedVoice = findVoiceForLang(lang);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onend = () => {
        finish(isStillValid());
      };

      utterance.onerror = (event) => {
        if (event && event.error === "interrupted") {
          finish(false);
          return;
        }
        finish(isStillValid());
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      finish(false);
    }
  });
}

/**
 * Произносит одну фразу заданное число раз (times) с одинаковой паузой betweenSpeechItems.
 */
async function speakRepeatedPhrase(
  text,
  lang,
  rate,
  expectedAutoToken = null,
  expectedSpeechToken = null,
  times = 1,
) {
  const isStillValid = () => {
    if (expectedAutoToken !== null && expectedAutoToken !== autoToken)
      return false;
    if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken)
      return false;
    return true;
  };

  for (let i = 0; i < times; i += 1) {
    if (!isStillValid()) return false;

    const ok = await speakSinglePhrase(
      text,
      lang,
      rate,
      expectedAutoToken,
      expectedSpeechToken,
    );
    if (!ok || !isStillValid()) return false;

    const pauseOk = await waitPause(
      TIMINGS.betweenSpeechItems,
      expectedAutoToken,
      expectedSpeechToken,
    );
    if (!pauseOk || !isStillValid()) return false;
  }

  return true;
}

/**
 * Озвучивает одну сторону карточки с сохранением прежней скорости и пауз:
 * 1) Немецкое слово — 2 раза
 * 2) Русский перевод слова — 1 раз
 * 3) Немецкое предложение — 2 раза
 * 4) Русский перевод предложения — 1 раз
 */
async function speakSideSequence(
  sideData,
  expectedAutoToken = null,
  expectedSpeechToken = null,
) {
  if (!sideData) return false;

  const isStillValid = () => {
    if (expectedAutoToken !== null && expectedAutoToken !== autoToken)
      return false;
    if (expectedSpeechToken !== null && expectedSpeechToken !== speechToken)
      return false;
    return true;
  };

  if (!isStillValid()) return false;

  const cleanDeSentence = stripHtml(sideData.deSentence);

  const ok1 = await speakRepeatedPhrase(
    sideData.de,
    "de-DE",
    SPEECH_RATES.deVerb,
    expectedAutoToken,
    expectedSpeechToken,
    REPEAT_COUNT,
  );
  if (!ok1 || !isStillValid()) return false;

  const ok2 = await speakRepeatedPhrase(
    sideData.ru,
    "ru-RU",
    SPEECH_RATES.ruVerb,
    expectedAutoToken,
    expectedSpeechToken,
    1,
  );
  if (!ok2 || !isStillValid()) return false;

  const ok3 = await speakRepeatedPhrase(
    cleanDeSentence,
    "de-DE",
    SPEECH_RATES.deSentence,
    expectedAutoToken,
    expectedSpeechToken,
    REPEAT_COUNT,
  );
  if (!ok3 || !isStillValid()) return false;

  const ok4 = await speakRepeatedPhrase(
    sideData.ruSentence,
    "ru-RU",
    SPEECH_RATES.ruSentence,
    expectedAutoToken,
    expectedSpeechToken,
    1,
  );
  if (!ok4 || !isStillValid()) return false;

  return true;
}

/**
 * Запуск озвучки выбранной стороны карточки ("front" или "back") по нажатию кнопки в правом верхнем углу.
 */
async function triggerManualSideSpeech(sideKey) {
  if (!("speechSynthesis" in window)) {
    setStatusNotice("Озвучка недоступна в этом браузере");
    return;
  }

  if (isAutoPlaying) {
    stopAutoMode({ cancelSpeech: false, hidePanel: true });
  }

  stopSpeech();
  const currentSpeechToken = speechToken;

  const item = getDb()[currentIndex];
  if (!item || !item[sideKey]) return;

  await speakSideSequence(item[sideKey], null, currentSpeechToken);
}

/**
 * Отрисовывает карточку по указанному индексу и возвращает её на лицевую сторону.
 */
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

/**
 * Переход к карточке по номеру, введённому в поле счётчика.
 */
function jumpToInputCard() {
  const db = getDb();
  if (db.length === 0 || !cardNumberInput) return;

  const rawValue = cardNumberInput.value.trim();
  const num = parseInt(rawValue, 10);

  if (Number.isNaN(num)) {
    updateCounterDisplay(currentIndex);
    return;
  }

  stopAutoMode({ cancelSpeech: true, hidePanel: true });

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

[autoStartInput, autoEndInput].forEach((inp) => {
  if (!inp) return;
  inp.addEventListener("input", () => {
    inp.value = inp.value.replace(/\D+/g, "");
  });
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      launchAutoPlayback();
    } else if (e.key === "Escape") {
      hideAutoRangePanel();
    }
  });
});

/**
 * Шаг вперёд (delta = 1) или назад (delta = -1) по активному списку карточек.
 */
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

/**
 * Формирует план воспроизведения для авторежима:
 * - Если оба поля пустые: начинает с текущей карточки до конца списка, затем крутится с первой карточки и дальше по кругу.
 * - Если указаны «С» и «По» (например, 10 и 13): крутится по карточкам с 10-й по 13-ю включительно.
 * - Если заполнено только одно поле: подставляет текущую карточку (для «С») или последнюю (для «По»).
 */
function buildAutoPlayConfig(activeList) {
  const total = activeList.length;
  const currentPosInActive = Math.max(0, activeList.indexOf(currentIndex));

  const rawStart = autoStartInput ? autoStartInput.value.trim() : "";
  const rawEnd = autoEndInput ? autoEndInput.value.trim() : "";

  const hasStart = rawStart !== "";
  const hasEnd = rawEnd !== "";

  if (!hasStart && !hasEnd) {
    return {
      startPos: 0,
      endPos: total - 1,
      initialPos: currentPosInActive,
      wrapFullDeckAfterFirstPass: true,
    };
  }

  let startNum = hasStart ? parseInt(rawStart, 10) : currentPosInActive + 1;
  let endNum = hasEnd ? parseInt(rawEnd, 10) : total;

  if (Number.isNaN(startNum)) startNum = currentPosInActive + 1;
  if (Number.isNaN(endNum)) endNum = total;

  let startPos = Math.min(Math.max(startNum, 1), total) - 1;
  let endPos = Math.min(Math.max(endNum, 1), total) - 1;

  if (startPos > endPos) {
    const temp = startPos;
    startPos = endPos;
    endPos = temp;
  }

  return {
    startPos,
    endPos,
    initialPos: startPos,
    wrapFullDeckAfterFirstPass: false,
  };
}

function getNextAutoCardIndex(activeList, rangeConfig, isFirstStep) {
  const total = activeList.length;
  if (total === 0) return currentIndex;

  if (isFirstStep) {
    return activeList[rangeConfig.initialPos];
  }

  const currentPos = activeList.indexOf(currentIndex);

  if (rangeConfig.wrapFullDeckAfterFirstPass) {
    if (currentPos === -1 || currentPos >= total - 1) {
      return activeList[0];
    }
    return activeList[currentPos + 1];
  }

  if (
    currentPos === -1 ||
    currentPos < rangeConfig.startPos ||
    currentPos >= rangeConfig.endPos
  ) {
    return activeList[rangeConfig.startPos];
  }

  return activeList[currentPos + 1];
}

/**
 * Основной цикл авторежима:
 * 1) Ставит карточку на лицевую сторону
 * 2) Озвучивает лицевую сторону (немецкие слово и фраза — по 2 раза, русские — по 1 разу)
 * 3) Переворачивает карточку на обратную сторону
 * 4) Озвучивает обратную сторону (немецкие слово и фраза — по 2 раза, русские — по 1 разу)
 * 5) Переходит к следующей карточке по заданному диапазону и повторяет цикл
 */
async function runAutoLoop(token) {
  const db = getDb();
  let isFirstStep = true;

  while (isAutoPlaying && token === autoToken) {
    const active = getActiveIndices();
    if (active.length === 0) break;

    if (!activeAutoRange) {
      activeAutoRange = buildAutoPlayConfig(active);
    }

    const targetIndex = getNextAutoCardIndex(
      active,
      activeAutoRange,
      isFirstStep,
    );
    isFirstStep = false;

    if (
      targetIndex !== currentIndex ||
      (card && card.classList.contains("flipped"))
    ) {
      currentIndex = targetIndex;
      renderCard(currentIndex);
    }

    const item = db[currentIndex];
    if (!item) break;

    if (card && card.classList.contains("flipped")) {
      card.classList.remove("flipped");
      const okReset = await waitPause(TIMINGS.afterResetFlip, token, null);
      if (!okReset) return;
    }

    const okFront = await speakSideSequence(item.front, token, null);
    if (!okFront) return;

    const okBeforeFlip = await waitPause(TIMINGS.beforeFlip, token, null);
    if (!okBeforeFlip) return;

    if (card) card.classList.add("flipped");
    const okFlipAnim = await waitPause(TIMINGS.flipAnimation, token, null);
    if (!okFlipAnim) return;

    const okAfterFlip = await waitPause(
      TIMINGS.afterFlipBeforeSpeak,
      token,
      null,
    );
    if (!okAfterFlip) return;

    const okBack = await speakSideSequence(item.back, token, null);
    if (!okBack) return;

    const okBeforeNext = await waitPause(TIMINGS.beforeNextCard, token, null);
    if (!okBeforeNext) return;
  }

  stopAutoMode({ cancelSpeech: false, hidePanel: false });
}

/**
 * Запускает цикл автопроигрывания с текущими значениями полей «С» и «По».
 */
function launchAutoPlayback() {
  if (!("speechSynthesis" in window)) {
    setStatusNotice("Озвучка недоступна в этом браузере");
    return;
  }

  if (onlyHardMode && getHardWordSet().size === 0) {
    onlyHardMode = false;
    updateHardFilterButton();
    setStatusNotice("Сложных слов нет — авторежим запущен по всем карточкам");
  }

  stopSpeech();
  activeAutoRange = null;
  autoToken += 1;
  const currentToken = autoToken;
  isAutoPlaying = true;
  hideAutoRangePanel();
  updateAutoButton();
  runAutoLoop(currentToken);
}

/**
 * По клику на «Авто»: открывает поля ввода диапазона («С» и «По»),
 * при повторном клике на «Авто» (если панель открыта) запускает проигрывание,
 * а если авторежим уже идёт — останавливает его.
 */
function toggleAutoMode() {
  if (isAutoPlaying) {
    stopAutoMode({ cancelSpeech: true, hidePanel: true });
    return;
  }

  if (autoRangeBox && !autoRangeBox.hidden) {
    launchAutoPlayback();
    return;
  }

  showAutoRangePanel();
}

/**
 * Переворачивает карточку вручную при клике на голубую шапку.
 */
function toggleCardFlip() {
  stopAutoMode({ cancelSpeech: true, hidePanel: true });
  stopSpeech();
  if (card) card.classList.toggle("flipped");
}

// Назначение обработчиков событий интерфейса
if (headerFront) headerFront.addEventListener("click", toggleCardFlip);
if (headerBack) headerBack.addEventListener("click", toggleCardFlip);

if (autoStartConfirmBtn) {
  autoStartConfirmBtn.addEventListener("click", launchAutoPlayback);
}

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
    triggerManualSideSpeech("front");
  });
}

if (speakBackBtn) {
  speakBackBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerManualSideSpeech("back");
  });
}

if (hardFilterBtn) {
  hardFilterBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: true, hidePanel: true });
    stopSpeech();

    if (!onlyHardMode) {
      if (getHardWordSet().size === 0) {
        setStatusNotice(
          "Список сложных слов пока пуст — отметьте чекбокс на нужной карточке",
        );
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
    stopAutoMode({ cancelSpeech: true, hidePanel: true });
    stopSpeech();
    stepCard(1);
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: true, hidePanel: true });
    stopSpeech();
    stepCard(-1);
  });
}

if (randomBtn) {
  randomBtn.addEventListener("click", () => {
    stopAutoMode({ cancelSpeech: true, hidePanel: true });
    stopSpeech();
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

if (
  "speechSynthesis" in window &&
  typeof window.speechSynthesis.addEventListener === "function"
) {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    window.speechSynthesis.getVoices();
  });
}

updateHardFilterButton();
updateAutoButton();
renderCard(currentIndex);

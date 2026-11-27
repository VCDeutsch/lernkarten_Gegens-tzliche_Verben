let currentIndex = 0;
let isAutoPlaying = false;
let autoToken = 0;

// Элементы DOM
const card = document.getElementById("flashcard");
const counterEl = document.getElementById("card-counter");
const headerFront = document.getElementById("header-front");
const headerBack = document.getElementById("header-back");
const autoBtn = document.getElementById("autoBtn");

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

// Настройки пауз (в миллисекундах) — легко подстроить под свой темп
const TIMINGS = {
  afterResetFlip: 750,      // пауза после возврата на лицевую сторону
  beforeFlip: 1000,         // пауза после озвучки 1-й стороны перед переворотом
  flipAnimation: 900,       // длительность 3D-переворота + небольшой запас
  afterFlipBeforeSpeak: 500,// пауза после переворота перед озвучкой 2-й стороны
  beforeNextCard: 1400      // пауза после озвучки 2-й стороны перед сменой карточки
};

// Удаляет HTML-теги из предложения перед отправкой в синтезатор речи
function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}

// Остановка текущей озвучки
function stopSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

// Обновление внешнего вида кнопки «Авто»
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

// Остановка авторежима и отмена ожидающих шагов
function stopAutoMode({ cancelSpeech = true } = {}) {
  autoToken += 1;
  isAutoPlaying = false;
  updateAutoButton();
  if (cancelSpeech) {
    stopSpeech();
  }
}

// Ожидалка с проверкой токена (прерывается, если нажали Стоп или переключили карточку)
function sleep(ms, token) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      resolve(token === autoToken);
    }, ms);

    // Если токен изменился, завершаем ожидание раньше через опрос/сброс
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

// Озвучивание одной стороны (глагол + пауза + предложение) и ожидание завершения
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

// Озвучивание по клику на кнопку 🔊 DE (вручную)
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

// Отрисовка текущей карточки
function renderCard(index) {
  stopSpeech();
  card.classList.remove("flipped");

  const item = antonymsDatabase[index];
  if (!item) return;

  frontDeVerb.textContent = item.front.de;
  frontDeSentence.innerHTML = item.front.deSentence;
  frontRuVerb.textContent = item.front.ru;
  frontRuSentence.textContent = item.front.ruSentence;

  backDeVerb.textContent = item.back.de;
  backDeSentence.innerHTML = item.back.deSentence;
  backRuVerb.textContent = item.back.ru;
  backRuSentence.textContent = item.back.ruSentence;

  counterEl.textContent = `Карточка ${index + 1} из ${antonymsDatabase.length}`;
}

// Основной цикл авторежима
async function runAutoLoop(token) {
  while (isAutoPlaying && token === autoToken) {
    const item = antonymsDatabase[currentIndex];
    if (!item) break;

    // Если карточка была перевёрнута, возвращаем на лицевую и ждём поворот
    if (card.classList.contains("flipped")) {
      card.classList.remove("flipped");
      const okReset = await sleep(TIMINGS.afterResetFlip, token);
      if (!okReset) return;
    }

    // 1. Озвучиваем лицевую сторону
    const okFront = await speakSideAndWait(item.front.de, item.front.deSentence, token);
    if (!okFront) return;

    // 2. Пауза перед переворотом
    const okBeforeFlip = await sleep(TIMINGS.beforeFlip, token);
    if (!okBeforeFlip) return;

    // 3. Переворачиваем на обратную сторону и ждём анимацию
    card.classList.add("flipped");
    const okFlipAnim = await sleep(TIMINGS.flipAnimation, token);
    if (!okFlipAnim) return;

    // 4. Небольшая пауза после разворота карточки перед голосом
    const okAfterFlip = await sleep(TIMINGS.afterFlipBeforeSpeak, token);
    if (!okAfterFlip) return;

    // 5. Озвучиваем обратную сторону
    const okBack = await speakSideAndWait(item.back.de, item.back.deSentence, token);
    if (!okBack) return;

    // 6. Пауза перед сменой на следующую карточку
    const okBeforeNext = await sleep(TIMINGS.beforeNextCard, token);
    if (!okBeforeNext) return;

    // 7. Переходим к следующей карточке
    currentIndex = (currentIndex + 1) % antonymsDatabase.length;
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

  autoToken += 1;
  const currentToken = autoToken;
  isAutoPlaying = true;
  updateAutoButton();
  runAutoLoop(currentToken);
}

// Ручной переворот по клику на голубую плашку останавливает авторежим
function toggleCardFlip() {
  stopAutoMode({ cancelSpeech: true });
  card.classList.toggle("flipped");
}

headerFront.addEventListener("click", toggleCardFlip);
headerBack.addEventListener("click", toggleCardFlip);

// Ручная озвучка останавливает авторежим и запускает выбранную сторону
speakFrontBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  stopAutoMode({ cancelSpeech: true });
  const item = antonymsDatabase[currentIndex];
  speakGerman(item.front.de, item.front.deSentence);
});

speakBackBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  stopAutoMode({ cancelSpeech: true });
  const item = antonymsDatabase[currentIndex];
  speakGerman(item.back.de, item.back.deSentence);
});

if (autoBtn) {
  autoBtn.addEventListener("click", toggleAutoMode);
}

// Ручная навигация останавливает авторежим
document.getElementById("nextBtn").addEventListener("click", () => {
  stopAutoMode({ cancelSpeech: true });
  currentIndex = (currentIndex + 1) % antonymsDatabase.length;
  renderCard(currentIndex);
});

document.getElementById("prevBtn").addEventListener("click", () => {
  stopAutoMode({ cancelSpeech: true });
  currentIndex = (currentIndex - 1 + antonymsDatabase.length) % antonymsDatabase.length;
  renderCard(currentIndex);
});

document.getElementById("randomBtn").addEventListener("click", () => {
  stopAutoMode({ cancelSpeech: true });
  if (antonymsDatabase.length <= 1) return;
  let nextIdx;
  do {
    nextIdx = Math.floor(Math.random() * antonymsDatabase.length);
  } while (nextIdx === currentIndex);
  currentIndex = nextIdx;
  renderCard(currentIndex);
});

// Инициализация первой карточки
renderCard(currentIndex);
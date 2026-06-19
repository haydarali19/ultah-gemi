const games = [
  {
    id: 1,
    title: "Jangan di forget",
    description: "Coba diinget-inget bebe, masa iya lupaa.",
    lockText: "Kenangan 1",
    reward: "Keren bebeee. sebagai PENGINGAT YANG BAIK, gua akuin boleh juga luuuw.",
  },
  {
    id: 2,
    title: "Eh eh eh awas jatoh",
    description: "Ibaratnya ini rasa cinta dan sayang aku yang sampe pada luber.",
    lockText: "Kenangan 2",
    reward: "Gua akuin setara WINDAH BASUDARA klo perihal main game.",
  },
  {
    id: 3,
    title: "Nyocokin not ngocokin",
    description: "Intinya nyocokin aja dah.",
    lockText: "Kenangan 3",
    reward: "Lagi-lagi gua akuin ingetan lu setara ALBERT EINSTEN.",
  },
  {
    id: 4,
    title: "Senyu (setan unyu)",
    description: "Karena di real life sangat BERANI sama setan, di game ini kamu bisa bejek bejek tuh setan.",
    lockText: "Kenangan 4",
    reward: "Jatohnya udah cees an sama KI PRANA LEWU.",
  },
  {
    id: 5,
    title: "TangTingTung",
    description: "Masa yang ini lupa. Seperti biasa, kalo salah cium aku.",
    lockText: "Kenangan 5",
    reward: "DEM DEM DEM u r so good brow, gatdem.",
  },
  {
    id: 6,
    title: "Memory Match",
    description: "Game ini defini ngebenerin bukan nyari penggantinya.",
    lockText: "Kenangan 6",
    reward: "Zhaaaaang, sabi lagi aje die.",
  },
];

// Isi field `image` kalau kamu sudah punya foto.
// Contoh: image: "./assets/photos/timeline/memory-1.jpg"
const timelineMemories = [
  {
    title: "Awal Segalanya",
    date: "2 Agustus 2025",
    image: "./assets/photos/timeline/roblox.jpeg",
    copy:
      "Ini bener-bener nggak terduga banget. Aku nggak tau jalan apa yang dikasih sama Tuhan buat aku nemuin kamu, yang jelas aku sangat bersyukur banget bisa kenal kamu. Walau kalo ditanya orang kenal dari mana, kita pasti kompak jawabnya bukan dari Roblox. HAHAHAHA.",
  },
  {
    title: "First Meet Up",
    date: "24 September 2025",
    image: "./assets/photos/timeline/ketemu.jpeg",
    copy:
      "Jujur, aku nggak tau harus expect apa waktu itu. Tapi begitu ketemu, semua canggungnya ilang sendiri. Jemput, nonton, makan ramen, ngopi, simpel banget sebenernya. Tapi entah kenapa hari itu ninggalin sesuatu yang sampe sekarang masih aku inget. Jujur aku masih suka salting kalo inget momen itu, HAHAHAHA.",
  },
  {
    title: "Photobooth Pertama",
    date: "5 Oktober 2025",
    image: "./assets/photos/timeline/photobooth.jpeg",
    copy:
      "Photomatics Blok M, frame Perunggu, dan satu momen kecil yang akhirnya bisa disimpen dalam bentuk foto. Kelihatannya sepele, tapi aku suka banget sama kenyataan kalau kita punya sesuatu yang bisa dilihat lagi dan diinget lagi. Nextnya kita harus namatin semua fotobooth yang ada di dunia yaa, biar bisa jadi koleksi kita berdua.",
  },
  {
    title: "First Time ke Rumah Aku",
    date: "29 November 2025",
    image: "./assets/photos/timeline/kerumah.jpeg",
    copy:
      "Kita keknya emang suka yang random-random ya. Dari yang awalnya cuma ngobrol, ketawa, dan makan bareng, sampe akhirnya aku dengan amat sangat random ngajak kamu kerumah aku. Rasanya seneng banget bisa liat kamu di tempat yang biasanya cuma aku aja yang ada.",
  },
  {
    title: "Wishlist Terwujud",
    date: "29 Maret 2026",
    image: "./assets/photos/timeline/ragunan.jpeg",
    copy:
      "Ragunan jadi salah satu hal yang akhirnya bisa kita centang bareng. Seneng aja rasanya ngeliat hal-hal kecil yang dulu cuma jadi omongan, pelan-pelan mulai kejadian. Semoga setelah ini masih banyak tempat dan cerita lain yang bisa kita jalanin bareng-bareng yaa.",
  },
  {
    title: "Lebaran Bareng",
    date: "21 Maret 2026",
    image: "./assets/photos/timeline/lebaran.jpeg",
    copy:
      "Lebaran tahun ini beda, ada kamu. Entah itu cuma ngobrol atau ketawa nggak jelas, semuanya jadi lebih berasa waktu kamu ada. Nggak nyangka momen sesederhana itu bisa jadi seberkesan ini. Semoga lebaran-lebaran berikutnya juga bisa kita jalanin bareng yaa bebe. I LOVE YOU SO MUCHH!!!",
  },
];

// Isi field `image` kalau kamu sudah punya foto.
// Contoh: image: "./assets/photos/dump/dump-1.jpg"
const photoDumpItems = [
  { image: "./assets/photos/dump/shesh.jpeg", caption: "ini bener bener gila bangett asdfghjkl" },
  { image: "./assets/photos/dump/pangling.jpeg", caption: "aku setiap liat foto ini masih ga nyangka kalo kamu bisa mau sama aku" },
  { image: "./assets/photos/dump/side.jpeg", caption: "side profile paling gila plus rambut yang badai dan bagus bangett" },
  { image: "./assets/photos/dump/candid.jpeg", caption: "candid paling gila asoyy. btw yang fotoin siapa ya?" },
  { image: "./assets/photos/dump/vhomb.jpeg", caption: "definisi foto sexy nakal tapi mukanya lucu dan imup" },
  { image: "./assets/photos/dump/bareface.jpeg", caption: "ini bener bener bareface tapi kayak bukan bareface. KOK BISA YAAA?!?!" },
];

const quizFeedback = [
  "Baaaap, kok bisa forget.",
  "Dutt, yang bener bener ajee.",
  "KOK BISA SALAH?!?!.",
];

const playlist = [
  { title: "Lagu 1", src: "./assets/audio/sertamulia.mp3" },
  { title: "Lagu 2", src: "./assets/audio/aminpalingserius.mp3" },
  { title: "Lagu 3", src: "./assets/audio/oneonly.mp3" },
];

const state = {
  completedGames: new Set(),
  modalOpen: false,
  currentCleanup: null,
  currentTrackIndex: 0,
};

const refs = {
  audio: document.getElementById("bg-music"),
  audioToggle: document.getElementById("audio-toggle"),
  audioToggleIcon: document.getElementById("audio-toggle-icon"),
  audioNext: document.getElementById("audio-next"),
  audioStatus: document.getElementById("audio-status"),
  celebrationLayer: document.getElementById("celebration-layer"),
  countdown: document.getElementById("countdown"),
  gamesGrid: document.getElementById("games-grid"),
  progressFill: document.getElementById("progress-fill"),
  progressCopy: document.getElementById("progress-copy"),
  modal: document.getElementById("game-modal"),
  modalContent: document.getElementById("modal-content"),
  toastArea: document.getElementById("toast-area"),
  certificateSection: document.getElementById("certificate-section"),
  gameWorldSection: document.getElementById("game-world"),
  timelineSection: document.getElementById("timeline"),
  photoDumpSection: document.getElementById("photo-dump"),
  letterSection: document.getElementById("letter"),
  closingSection: document.getElementById("closing"),
  timelineList: document.getElementById("timeline-list"),
  photoGrid: document.getElementById("photo-grid"),
  celebrateAgain: document.getElementById("celebrate-again"),
  gameCardTemplate: document.getElementById("game-card-template"),
};

function init() {
  renderGames();
  renderTimeline();
  renderPhotos();
  setupCountdown();
  setupAudio();
  setupScrolling();
  setupModal();
  setupCelebration();
  spawnPetals();
}

function setupAudio() {
  if (!refs.audio || !refs.audioToggle || !refs.audioNext || !refs.audioStatus || !refs.audioToggleIcon) {
    return;
  }

  let statusHideTimeout = null;
  syncTrackSource();

  const volumeSlider = document.getElementById("volume-slider");
  refs.audio.volume = 0.5;

  refs.audioToggle.addEventListener("click", () => {
    volumeSlider.classList.toggle("visible");
  });

  volumeSlider.addEventListener("input", () => {
    refs.audio.volume = volumeSlider.value;
  });

  function showStatus(text) {
    refs.audioStatus.textContent = text;
    refs.audioStatus.classList.remove("is-hidden");
    refs.audioStatus.classList.add("is-visible");
    clearTimeout(statusHideTimeout);
  }

  function hideStatusLater() {
    clearTimeout(statusHideTimeout);
    statusHideTimeout = setTimeout(() => {
      refs.audioStatus.classList.remove("is-visible");
      refs.audioStatus.classList.add("is-hidden");
    }, 2200);
  }

  function updateToggleIcon() {
    refs.audioToggleIcon.textContent = refs.audio.paused ? "▶" : "❚❚";
  }

  function syncTrackSource() {
    const track = playlist[state.currentTrackIndex];
    refs.audio.src = track.src;
    refs.audio.load();
    updateToggleIcon();
  }

  async function playCurrentTrack() {
    const track = playlist[state.currentTrackIndex];
    try {
      await refs.audio.play();
      updateToggleIcon();
      // showStatus(`Now playing: ${track.title}`);
      hideStatusLater();
    } catch (error) {
      updateToggleIcon();
      // showStatus(`File ${track.title} belum ada`);
      hideStatusLater();
    }
  }

  refs.audioToggle.addEventListener("click", async () => {
    if (refs.audio.paused) {
      await playCurrentTrack();
    } else {
      refs.audio.pause();
      updateToggleIcon();
      refs.audioStatus.classList.remove("is-visible");
      refs.audioStatus.classList.add("is-hidden");
    }
  });

  refs.audioNext.addEventListener("click", async () => {
    state.currentTrackIndex = (state.currentTrackIndex + 1) % playlist.length;
    syncTrackSource();
    await playCurrentTrack();
  });

  refs.audio.addEventListener("ended", async () => {
    state.currentTrackIndex = (state.currentTrackIndex + 1) % playlist.length;
    syncTrackSource();
    await playCurrentTrack();
  });
}

function setupScrolling() {
  document.querySelectorAll("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.querySelector(button.dataset.scrollTarget);
      if (target) {
        if (button.dataset.scrollTarget === "#game-world") {
          refs.gameWorldSection.classList.remove("hidden");
        }
        if (button.dataset.scrollTarget === "#timeline") {
          revealMemorySections();
        }
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function setupCountdown() {
  const targetDate = new Date("2026-06-20T00:00:00+07:00");

  function tick() {
    const now = new Date();
    const diff = Math.max(targetDate - now, 0);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    refs.countdown.querySelector('[data-unit="days"]').textContent = String(days).padStart(2, "0");
    refs.countdown.querySelector('[data-unit="hours"]').textContent = String(hours).padStart(2, "0");
    refs.countdown.querySelector('[data-unit="minutes"]').textContent = String(minutes).padStart(2, "0");
    refs.countdown.querySelector('[data-unit="seconds"]').textContent = String(seconds).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);
}

function setupModal() {
  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });
}

function openModal(content) {
  if (state.modalOpen) {
    closeModal();
  }

  state.modalOpen = true;
  refs.modalContent.innerHTML = "";
  refs.modalContent.appendChild(content);
  refs.modal.classList.remove("hidden");
  refs.modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  if (typeof state.currentCleanup === "function") {
    state.currentCleanup();
  }

  state.currentCleanup = null;
  state.modalOpen = false;
  refs.modal.classList.add("hidden");
  refs.modal.setAttribute("aria-hidden", "true");
  refs.modalContent.innerHTML = "";
}

function renderGames() {
  refs.gamesGrid.innerHTML = "";

  games.forEach((game) => {
    const fragment = refs.gameCardTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".game-card");
    const done = state.completedGames.has(game.id);

    fragment.querySelector(".game-number").textContent = String(game.id).padStart(2, "0");
    fragment.querySelector(".game-status").textContent = done ? "Selesai ✓" : "Terkunci 🔒";
    fragment.querySelector("h3").textContent = game.title;
    fragment.querySelector(".game-description").textContent = game.description;

    const button = fragment.querySelector(".game-open");
    button.textContent = done ? "Main Lagi" : "Buka Tantangan";
    button.addEventListener("click", () => openGame(game.id));

    if (done) {
      card.style.borderColor = "rgba(103, 173, 112, 0.42)";
    }

    refs.gamesGrid.appendChild(fragment);
  });

  const total = games.length;
  const completed = state.completedGames.size;
  refs.progressFill.style.width = `${(completed / total) * 100}%`;

  if (completed === total) {
    refs.progressCopy.textContent = `${completed} / ${total} selesai • semua kenangan sudah kebuka`;
  } else if (completed === 0) {
    refs.progressCopy.textContent = `${completed} / ${total} selesai • semua kenangan masih dikunci`;
  } else {
    refs.progressCopy.textContent = `${completed} / ${total} selesai • masih ada kenangan yang belum kebuka`;
  }
}

function renderTimeline() {
  refs.timelineList.innerHTML = timelineMemories
    .map(
      (memory) => `
        <article class="timeline-card">
          <div class="timeline-visual" ${memory.image ? `style="background-image: linear-gradient(180deg, rgba(18,18,18,0.18), rgba(10,10,10,0.46)), url('${memory.image}'); background-size: cover; background-position: center;"` : 'aria-hidden="true"'}>
            ${memory.image ? "" : '<div class="tulip-watermark small" aria-hidden="true"></div>'}
          </div>
          <div class="timeline-content">
            <h3>${memory.title}</h3>
            <p class="timeline-date">${memory.date}</p>
            <p>${memory.copy}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderPhotos() {
  refs.photoGrid.innerHTML = photoDumpItems
    .map((item, index) => {
      const rotations = ["-2deg", "2deg", "-1deg", "1.5deg", "-1.5deg", "2.2deg"];
      return `
        <article class="photo-card" style="--rotation: ${rotations[index % rotations.length]}">
          <div class="photo-placeholder" ${item.image ? `style="background-image: linear-gradient(180deg, rgba(18,18,18,0.12), rgba(10,10,10,0.3)), url('${item.image}'); background-size: cover; background-position: center;"` : 'aria-label="placeholder foto"'}>
            ${item.image ? "" : '<div class="tulip-watermark" aria-hidden="true"></div>'}
          </div>
          <p class="photo-caption">${item.caption}</p>
        </article>
      `;
    })
    .join("");
}

function openGame(id) {
  switch (id) {
    case 1:
      openQuizGameOne();
      break;
    case 2:
      openCatchHeart();
      break;
    case 3:
      openPuzzleGame();
      break;
    case 4:
      openGhostGame();
      break;
    case 5:
      openQuizGameFive();
      break;
    case 6:
      openMemoryMatch();
      break;
    default:
      break;
  }
}

function markGameComplete(id) {
  const alreadyDone = state.completedGames.has(id);
  state.completedGames.add(id);
  renderGames();

  if (!alreadyDone) {
    showToast(`${games[id - 1].title} selesai`);
  }

  if (state.completedGames.size === games.length) {
    revealAfterGames();
  }
}

function revealAfterGames() {
  refs.certificateSection.classList.remove("hidden");
}

function revealMemorySections() {
  refs.timelineSection.classList.remove("hidden");
  refs.photoDumpSection.classList.remove("hidden");
  refs.letterSection.classList.remove("hidden");
  refs.closingSection.classList.remove("hidden");
}

function showReward(gameId) {
  const game = games.find((entry) => entry.id === gameId);
  markGameComplete(gameId);

  const wrap = document.createElement("div");
  wrap.className = "reward-card";
  wrap.innerHTML = `
    <p class="eyebrow">Kenangan Terbuka</p>
    <h3>${game.lockText}</h3>
    <p>${game.reward}</p>
    <button class="primary-button close-reward">${state.completedGames.size === games.length ? "Lihat Hasilnya" : "Lanjut Perjalanan"
    }</button>
  `;

  wrap.querySelector(".close-reward").addEventListener("click", () => {
    closeModal();

    if (state.completedGames.size === games.length) {
      refs.certificateSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      document.querySelector("#game-world").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  openModal(wrap);
}

function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = text;
  refs.toastArea.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2600);
}

function buildGameShell(title, intro) {
  const wrap = document.createElement("div");
  wrap.className = "game-shell";
  wrap.innerHTML = `
    <p class="eyebrow">Mini Game</p>
    <h3>${title}</h3>
    <p>${intro}</p>
  `;
  return wrap;
}

function mountQuiz(shell, questions, gameId) {
  let currentQuestion = 0;
  let correctCount = 0;
  const quizWrap = document.createElement("div");
  shell.appendChild(quizWrap);

  function renderQuestion() {
    const current = questions[currentQuestion];
    quizWrap.innerHTML = "";

    const title = document.createElement("div");
    title.className = "game-stats";
    title.innerHTML = `<span>Soal ${currentQuestion + 1} / ${questions.length}</span><span>Benar: ${correctCount}</span>`;

    const prompt = document.createElement("p");
    prompt.innerHTML = `<strong>${current.question}</strong>`;

    const options = document.createElement("div");
    options.className = "quiz-options";

    current.options.forEach((option) => {
      const button = document.createElement("button");
      button.className = "game-option";
      button.textContent = option;
      button.addEventListener("click", () => {
        const isCorrect = option === current.answer;
        button.classList.add(isCorrect ? "correct" : "wrong");

        const feedback = document.createElement("div");
        feedback.className = `feedback-banner ${isCorrect ? "success" : "error"}`;
        feedback.textContent = isCorrect
          ? "Asooooy banget."
          : quizFeedback[Math.floor(Math.random() * quizFeedback.length)];

        options.querySelectorAll("button").forEach((btn) => {
          btn.disabled = true;
        });

        if (isCorrect) {
          correctCount += 1;
        }

        quizWrap.appendChild(feedback);

        setTimeout(() => {
          if (!isCorrect) {
            renderQuestion();
            return;
          }

          currentQuestion += 1;
          if (currentQuestion >= questions.length) {
            showReward(gameId);
          } else {
            renderQuestion();
          }
        }, 900);
      });

      options.appendChild(button);
    });

    quizWrap.append(title, prompt, options);
  }

  renderQuestion();
}

function openQuizGameOne() {
  const shell = buildGameShell(
    "Jangan di forget",
    "Gampang kok ini dut. Nyantai aja milihnya, klo salah jawab cium aku yahhh.",
  );

  const questions = [
    {
      question: "Di mana pertama kali kita ketemu?",
      options: ["Instagram", "Discord", "Roblox"],
      answer: "Roblox",
    },
    {
      question: "Tanggal berapa kita pertama kali ketemu di real life?",
      options: ["24 September 2025", "12 Agustus 2025", "22 Juli 2025"],
      answer: "24 September 2025",
    },
    {
      question: "Dari banyaknya wishlist kita, yang pertama kali terwujud apa?",
      options: ["Minum tuku sambil liat softball", "Ke ragunan", "Nonton potong sapi bareng"],
      answer: "Ke ragunan",
    },
  ];

  mountQuiz(shell, questions, 1);
  openModal(shell);
}

function openQuizGameFive() {
  const shell = buildGameShell(
    "TangTingTung",
    "Nama gamenya doang tangtingtung, milihnya mah jangan.",
  );

  const questions = [
    {
      question: "Wishlist apa yang terwujudnya terlalu random?",
      options: ["Nonton potong sapi", "Nonton konser", "Naik bianglala"],
      answer: "Nonton potong sapi",
    },
    {
      question: "Dari banyak tempat nongkrong yang udah kita datengin, mostly paling banyak kemana?",
      options: ["Robuy", "Bento", "Toleransi"],
      answer: "Toleransi",
    },
    {
      question: "Favorit kata yang sering kita ucapin?",
      options: ["Busenggg", "Si paling", "Asooooy"],
      answer: "Asooooy",
    },
  ];

  mountQuiz(shell, questions, 5);
  openModal(shell);
}

function openCatchHeart() {
  const shell = buildGameShell(
    "Eh eh eh awas jatoh",
    "Tangkap dut, jangan ampe ada rasa cinta dan sayang aku yang jatoh.",
  );

  let score = 0;
  let misses = 0;
  let timeLeft = 30;
  let basketX = 50;
  let animationFrame = null;
  let spawnInterval = null;
  let timerInterval = null;
  const items = [];

  const stats = document.createElement("div");
  stats.className = "game-stats";

  const board = document.createElement("div");
  board.className = "catch-shell";
  board.innerHTML = '<div class="catch-basket" aria-hidden="true"></div>';
  const basket = board.querySelector(".catch-basket");

  function renderStats() {
    stats.innerHTML = `<span>Score: ${score} / 12</span><span>Miss: ${misses} / 8</span><span>Waktu: ${timeLeft} detik</span>`;
  }

  function setBasketPosition() {
    basket.style.left = `${basketX}%`;
  }

  function spawnItem() {
    const item = document.createElement("div");
    const isPetal = Math.random() < 0.25;
    item.className = isPetal ? "petal-item" : "catch-item";
    item.textContent = isPetal ? "❀" : "❤";
    const entry = {
      element: item,
      x: 8 + Math.random() * 84,
      y: -12,
      speed: 1.8 + Math.random() * 1.25,
    };
    item.style.left = `${entry.x}%`;
    board.appendChild(item);
    items.push(entry);
  }

  function cleanup() {
    cancelAnimationFrame(animationFrame);
    clearInterval(spawnInterval);
    clearInterval(timerInterval);
  }

  function finish(success) {
    cleanup();
    if (success) {
      showReward(2);
    } else if (!shell.querySelector(".feedback-banner")) {
      const feedback = document.createElement("div");
      feedback.className = "feedback-banner error";
      feedback.textContent = "Hampir. Coba sekali lagi, hati-hatinya belum kekumpul semua.";
      shell.appendChild(feedback);
    }
  }

  function loop() {
    const boardRect = board.getBoundingClientRect();
    const basketCenter = (basketX / 100) * boardRect.width;

    items.forEach((entry) => {
      entry.y += entry.speed;
      entry.element.style.transform = `translateY(${entry.y}px)`;
    });

    for (let index = items.length - 1; index >= 0; index -= 1) {
      const entry = items[index];
      const itemX = (entry.x / 100) * boardRect.width;

      if (entry.y > boardRect.height - 85 && Math.abs(itemX - basketCenter) < 68) {
        entry.element.remove();
        items.splice(index, 1);
        score += 1;
        renderStats();
        if (score >= 12) {
          finish(true);
          return;
        }
      } else if (entry.y > boardRect.height) {
        entry.element.remove();
        items.splice(index, 1);
        misses += 1;
        renderStats();
        if (misses > 8) {
          finish(false);
          return;
        }
      }
    }

    animationFrame = requestAnimationFrame(loop);
  }

  function moveBasket(clientX) {
    const rect = board.getBoundingClientRect();
    basketX = ((clientX - rect.left) / rect.width) * 100;
    basketX = Math.min(92, Math.max(8, basketX));
    setBasketPosition();
  }

  board.addEventListener("pointermove", (event) => {
    moveBasket(event.clientX);
  });

  board.addEventListener("pointerdown", (event) => {
    moveBasket(event.clientX);
  });

  board.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];
    if (touch) {
      moveBasket(touch.clientX);
    }
  });

  state.currentCleanup = cleanup;
  setBasketPosition();
  renderStats();
  shell.append(stats, board);
  openModal(shell);

  spawnInterval = setInterval(spawnItem, 950);
  timerInterval = setInterval(() => {
    timeLeft -= 1;
    renderStats();
    if (timeLeft <= 0) {
      finish(score >= 12);
    }
  }, 1000);
  loop();
}

function openPuzzleGame() {
  const shell = buildGameShell(
    "Nyocokin not ngocokin",
    "Tugas kamu disini cuma taro jawaban yang bener ke dalam cluenya.",
  );
  shell.classList.add("puzzle-shell");

  const pieces = [
    {
      id: "A",
      label: "Photomatics Blok M",
      clue: "Perunggu.",
    },
    {
      id: "B",
      label: "Nonton Konser",
      clue: "Rusuh tapi ngangenin",
    },
    {
      id: "C",
      label: "Bagi Kopi",
      clue: "Tempat Ngopi Pertama",
    },
    {
      id: "D",
      label: "Couple Outfit",
      clue: "Warung bu Gendut",
    },
  ];

  let placed = 0;
  const shuffled = [...pieces].sort(() => Math.random() - 0.5);
  const stats = document.createElement("div");
  stats.className = "hint-pill";
  stats.textContent = "Tarik potongannya ke slot yang cocok.";

  const board = document.createElement("div");
  board.className = "puzzle-board";

  pieces.forEach((piece) => {
    const slot = document.createElement("div");
    slot.className = "puzzle-slot";
    slot.dataset.expected = piece.id;
    slot.textContent = piece.clue;

    slot.addEventListener("dragover", (event) => {
      event.preventDefault();
    });

    slot.addEventListener("drop", (event) => {
      event.preventDefault();
      const droppedId = event.dataTransfer.getData("text/plain");
      const pieceEl = shell.querySelector(`[data-piece-id="${droppedId}"]`);

      if (!pieceEl || slot.classList.contains("filled")) {
        return;
      }

      if (droppedId === slot.dataset.expected) {
        slot.textContent = pieceEl.textContent;
        slot.classList.add("filled");
        pieceEl.draggable = false;
        pieceEl.style.visibility = "hidden";
        placed += 1;

        if (placed === pieces.length) {
          showReward(3);
        }
      } else {
        stats.textContent = "Ups, ini belum bener. Coba lagi bebe.";
      }
    });

    board.appendChild(slot);
  });

  shuffled.forEach((piece) => {
    const pieceEl = document.createElement("div");
    pieceEl.className = "puzzle-piece";
    pieceEl.draggable = true;
    pieceEl.dataset.pieceId = piece.id;
    pieceEl.textContent = piece.label;
    pieceEl.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", piece.id);
    });
    board.appendChild(pieceEl);
  });

  const reset = document.createElement("button");
  reset.className = "secondary-button puzzle-reset";
  reset.textContent = "Acak Lagi";
  reset.addEventListener("click", () => {
    closeModal();
    openPuzzleGame();
  });

  shell.append(stats, board, reset);
  openModal(shell);
}

function openGhostGame() {
  const shell = buildGameShell(
    "Senyu (setan unyu)",
    "Karena di real life sangat BERANI sama setan, di game ini kamu bisa bejek bejek tuh.",
  );

  let score = 0;
  let timeLeft = 18;
  let activeGhosts = 0;
  let timer = null;
  const targetScore = 8;

  const stats = document.createElement("div");
  stats.className = "game-stats";

  const board = document.createElement("div");
  board.className = "ghost-board";
  board.innerHTML = '<div class="ghost-player">❤</div>';

  function renderStats() {
    stats.innerHTML = `<span>Ghost hilang: ${score} / ${targetScore}</span><span>Waktu: ${timeLeft} detik</span><span>Semangat: penuh</span>`;
  }

  function spawnGhost() {
    if (activeGhosts >= 3) {
      return;
    }

    activeGhosts += 1;
    const ghost = document.createElement("button");
    ghost.className = "ghost-target";
    ghost.type = "button";
    ghost.textContent = "👻";
    ghost.style.left = `${10 + Math.random() * 75}%`;
    ghost.style.top = `${10 + Math.random() * 62}%`;

    ghost.addEventListener("click", () => {
      ghost.remove();
      activeGhosts -= 1;
      score += 1;
      renderStats();

      if (score >= targetScore) {
        clearInterval(timer);
        showReward(4);
      } else {
        spawnGhost();
      }
    });

    board.appendChild(ghost);

    setTimeout(() => {
      if (ghost.isConnected) {
        ghost.remove();
        activeGhosts -= 1;
      }
    }, 2400);
  }

  shell.append(stats, board);
  renderStats();
  openModal(shell);

  state.currentCleanup = () => {
    clearInterval(timer);
  };

  for (let index = 0; index < 3; index += 1) {
    spawnGhost();
  }

  timer = setInterval(() => {
    timeLeft -= 1;
    renderStats();

    if (Math.random() > 0.55) {
      spawnGhost();
    }

    if (timeLeft <= 0) {
      clearInterval(timer);
      if (score >= targetScore) {
        showReward(4);
      } else if (!shell.querySelector(".feedback-banner")) {
        const feedback = document.createElement("div");
        feedback.className = "feedback-banner error";
        feedback.textContent = "Ups, hantunya keburu deket. Coba lagi.";
        shell.appendChild(feedback);
      }
    }
  }, 1000);
}

function openMemoryMatch() {
  const shell = buildGameShell(
    "Memory Match",
    "Gatau mau ngetik apa, yang jelas aku sayang kamu.",
  );

  const icons = ["❤", "🎮", "🍜", "📸", "👻", "🌷"];
  const cards = [...icons, ...icons]
    .map((icon, index) => ({ id: index, icon }))
    .sort(() => Math.random() - 0.5);

  let selected = [];
  let matches = 0;
  let moves = 0;

  const stats = document.createElement("div");
  stats.className = "game-stats";

  const board = document.createElement("div");
  board.className = "match-board";

  function renderStats() {
    stats.innerHTML = `<span>Pasangan: ${matches} / 6</span><span>Move: ${moves}</span><span>Hint: ingetin tiap tempatnya</span>`;
  }

  cards.forEach((card) => {
    const button = document.createElement("button");
    button.className = "match-card";
    button.type = "button";
    button.dataset.icon = card.icon;
    button.dataset.id = card.id;
    button.textContent = "✦";

    button.addEventListener("click", () => {
      if (button.classList.contains("revealed") || button.classList.contains("matched") || selected.length >= 2) {
        return;
      }

      button.classList.add("revealed");
      button.textContent = card.icon;
      selected.push(button);

      if (selected.length === 2) {
        moves += 1;
        renderStats();
        const [first, second] = selected;
        const isMatch = first.dataset.icon === second.dataset.icon;

        setTimeout(() => {
          if (isMatch) {
            first.classList.remove("revealed");
            second.classList.remove("revealed");
            first.classList.add("matched");
            second.classList.add("matched");
            matches += 1;
            if (matches === 6) {
              showReward(6);
              return;
            }
          } else {
            first.classList.remove("revealed");
            second.classList.remove("revealed");
            first.textContent = "✦";
            second.textContent = "✦";
          }

          selected = [];
          renderStats();
        }, 700);
      }
    });

    board.appendChild(button);
  });

  renderStats();
  shell.append(stats, board);
  openModal(shell);
}

function setupCelebration() {
  refs.celebrateAgain.addEventListener("click", () => {
    showToast("Biar sertifikatnya sekalian ditemenin hujan tulip.");
    burstPetals();
  });
}

function spawnPetals() {
  const layer = document.querySelector(".petal-layer");

  function createPetal() {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${8 + Math.random() * 7}s`;
    petal.style.animationDelay = `${Math.random() * 3}s`;
    petal.style.setProperty("--drift-x", `${-50 + Math.random() * 100}px`);
    layer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 15000);
  }

  for (let index = 0; index < 16; index += 1) {
    setTimeout(createPetal, index * 350);
  }

  setInterval(createPetal, 1300);
}

function burstPetals() {
  const layer = refs.celebrationLayer || document.querySelector(".celebration-layer");
  for (let index = 0; index < 18; index += 1) {
    const petal = document.createElement("span");
    petal.className = "celebration-petal";
    petal.style.left = `${15 + Math.random() * 70}%`;
    petal.style.animationDuration = `${4.6 + Math.random() * 2.2}s`;
    petal.style.setProperty("--drift-x", `${-90 + Math.random() * 180}px`);
    layer.appendChild(petal);
    setTimeout(() => {
      petal.remove();
    }, 8000);
  }
}

init();
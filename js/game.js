// Meridyen v2 — Sıralı 3 Aşamalı Oyun Motoru (1 Bölge + 2 Sayısal Soru)
const PLAYER_PALETTE = [
  { name: "Kırmızı", hex: "#ef4444" },
  { name: "Mavi", hex: "#38bdf8" },
  { name: "Altın", hex: "#facc15" },
  { name: "Mor", hex: "#c084fc" },
  { name: "Turkuaz", hex: "#2dd4bf" },
  { name: "Turuncu", hex: "#fb923c" }
];
const DIFFICULTY_LEVELS = ["green", "yellow", "blue", "red"];
const DIFFICULTY_LABELS = {
  green: "Yeşil • Kolay",
  yellow: "Sarı • Orta",
  blue: "Mavi • Zor",
  red: "Kırmızı • Uzman"
};
const PLAYER_NAMES_STORAGE_KEY = "meridyen_player_names";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function assignPlayerInitials(players) {
  const used = new Set();
  players.forEach((player, index) => {
    const words = player.name.trim().split(/\s+/).filter(Boolean);
    const letterWords = words.filter(word => /\p{L}/u.test(word));
    const firstLetter = word => Array.from(word).find(character => /\p{L}/u.test(character)) || "";
    const letters = Array.from(player.name).filter(character => /\p{L}/u.test(character));
    const upper = value => value.toLocaleUpperCase("tr-TR");
    const first = letters[0] || String(index + 1);
    const base = letterWords.length > 1
      ? letterWords.slice(0, 2).map(firstLetter).join("")
      : Array.from(letterWords[0] || "").filter(character => /\p{L}/u.test(character)).slice(0, 2).join("");
    const candidates = [upper(base)];

    for (let letterIndex = 2; letterIndex < letters.length; letterIndex++) {
      candidates.push(upper(`${first}${letters[letterIndex]}`));
    }

    if (Array.from(candidates[0] || "").length < 2) {
      candidates.unshift(upper(`${first}${index + 1}`));
    }

    let initials = candidates.find(candidate => Array.from(candidate).length === 2 && !used.has(candidate));
    let suffix = 2;
    while (!initials || used.has(initials)) {
      initials = upper(`${first}${suffix}`);
      suffix += 1;
    }
    player.initials = initials;
    used.add(initials);
  });
  return players;
}

class MeridyenGame {
  constructor() {
    this.mode = "turkey"; // 'turkey' | 'world'
    this.totalRounds = 10;
    this.currentRound = 0;
    this.players = [];
    this.deck = [];
    this.currentCard = null;

    // Sıralı aşama durumu: 0 = Bölge (Harita), 1 = 1. Sayısal, 2 = 2. Sayısal
    this.stageIndex = 0;
    this.roundStartPlayerIndex = 0;
    this.stageTurnQueue = [];
    this.stageTurnOrdinal = 0;
    this.activePlayerIndex = 0;
    this.actedInCurrentStage = new Set();
    this.isInputLocked = true;
    this.spotlightSequence = 0;

    // Tur içi yerleşimler
    this.mapPlacements = []; // { regionId, playerId }
    this.barPlacements = [[], []]; // bar 0 ve bar 1 için { rangeIndex, playerId }
    this.pendingMove = null;
    this.roundResolved = false;
    this.gameEnded = false;
    this.turnDurationSeconds = 20;
    this.turnTimerInterval = null;
    this.turnTimerDeadline = 0;
    this.turnTimerRemainingMs = 0;
    this.turnTimerLastSecond = null;
    this.turnTimerArmed = false;
    this.turnTimerExpired = false;
    this.scheduledTimeouts = new Set();
    this.scheduledTimeoutsPaused = false;
    this.toastTimer = null;
    this.lobbyPlayerDraft = this._loadLobbyPlayerPreferences();

    this.mapEngine = new MapEngine(
      document.getElementById("game-map-svg"),
      document.getElementById("map-viewport-wrapper"),
      (region) => this.handleMapRegionPreview(region)
    );

    this._initLobbyUI();
    this._bindGlobalEvents();
    this._updateSoundButton();
    this._initPWA();
  }

  _initLobbyUI() {
    const countSelect = document.getElementById("player-count");
    const listContainer = document.getElementById("players-setup-list");

    const refreshRoleLabels = () => {
      let humanOrdinal = 0;
      let botOrdinal = 0;
      listContainer.querySelectorAll(".player-setup-row").forEach(row => {
        const isBot = row.querySelector(".player-type-select").value === "bot";
        const ordinal = isBot ? ++botOrdinal : ++humanOrdinal;
        const defaultName = `${isBot ? "Bot" : "Oyuncu"} ${ordinal}`;
        const role = row.querySelector(".player-setup-role");
        const nameInput = row.querySelector(".player-name-input");
        role.textContent = isBot ? `🤖 ${defaultName}` : defaultName;
        nameInput.placeholder = defaultName;
        nameInput.setAttribute("aria-label", `${defaultName} adı`);
      });
    };

    const renderPlayerRows = () => {
      listContainer.querySelectorAll(".player-setup-row").forEach((row, index) => {
        this.lobbyPlayerDraft.names[index] = row.querySelector(".player-name-input").value;
        this.lobbyPlayerDraft.types[index] = row.querySelector(".player-type-select").value;
      });

      const count = parseInt(countSelect.value, 10);
      listContainer.replaceChildren();
      for (let i = 0; i < count; i++) {
        const type = this.lobbyPlayerDraft.types[i] || (i === 0 ? "human" : "bot");
        this.lobbyPlayerDraft.types[i] = type;
        const isBot = type === "bot";
        const row = document.createElement("div");
        row.className = "player-setup-row";
        const colorDot = document.createElement("span");
        colorDot.className = "color-dot";
        colorDot.style.background = PLAYER_PALETTE[i].hex;

        const role = document.createElement("span");
        role.className = "player-setup-role";
        role.textContent = isBot ? "🤖 Bot" : "Oyuncu";

        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.className = "player-name-input";
        nameInput.dataset.idx = String(i);
        nameInput.maxLength = 16;
        nameInput.autocomplete = "nickname";
        nameInput.placeholder = "";
        nameInput.setAttribute("aria-label", "Oyuncu adı");
        nameInput.value = this.lobbyPlayerDraft.names[i] || "";

        const typeSelect = document.createElement("select");
        typeSelect.className = "player-type-select";
        typeSelect.dataset.idx = String(i);
        typeSelect.setAttribute("aria-label", `${i + 1}. oyuncu türü`);
        typeSelect.innerHTML = `
          <option value="human">İnsan</option>
          <option value="bot">Akıllı Bot</option>
        `;
        typeSelect.value = type;

        nameInput.addEventListener("input", () => {
          this.lobbyPlayerDraft.names[i] = nameInput.value;
          this._saveLobbyPlayerPreferences();
        });
        typeSelect.addEventListener("change", () => {
          this.lobbyPlayerDraft.types[i] = typeSelect.value;
          refreshRoleLabels();
          this._saveLobbyPlayerPreferences();
        });

        row.append(colorDot, role, nameInput, typeSelect);
        listContainer.appendChild(row);
      }
      refreshRoleLabels();
      this._saveLobbyPlayerPreferences();
    };

    countSelect.addEventListener("change", renderPlayerRows);
    renderPlayerRows();

    document.querySelectorAll(".difficulty-choice").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".difficulty-choice").forEach(choice => {
          const selected = choice === button;
          choice.classList.toggle("is-selected", selected);
          choice.setAttribute("aria-pressed", String(selected));
        });
      });
    });
  }

  _loadLobbyPlayerPreferences() {
    let serialized;
    try {
      serialized = window.localStorage.getItem(PLAYER_NAMES_STORAGE_KEY);
    } catch (error) {
      console.warn("Oyuncu isimleri yerel depodan okunamadı.", error);
      return { names: [], types: [] };
    }
    if (!serialized) return { names: [], types: [] };

    let saved;
    try {
      saved = JSON.parse(serialized);
    } catch (error) {
      console.warn("Kaydedilmiş oyuncu tercihleri geçersiz JSON içeriyor.", error);
      return { names: [], types: [] };
    }
    if (Array.isArray(saved)) {
      return {
        names: saved.map(name => typeof name === "string" ? name.slice(0, 16) : ""),
        types: []
      };
    }
    if (!saved || typeof saved !== "object") return { names: [], types: [] };
    return {
      names: Array.isArray(saved.names)
        ? saved.names.map(name => typeof name === "string" ? name.slice(0, 16) : "")
        : [],
      types: Array.isArray(saved.types)
        ? saved.types.map(type => type === "bot" ? "bot" : "human")
        : []
    };
  }

  _saveLobbyPlayerPreferences() {
    try {
      window.localStorage.setItem(
        PLAYER_NAMES_STORAGE_KEY,
        JSON.stringify(this.lobbyPlayerDraft)
      );
    } catch (error) {
      console.warn("Oyuncu isimleri yerel depoya kaydedilemedi.", error);
    }
  }

  _initPWA() {
    const protocol = window.location.protocol;
    if (
      window.navigator.serviceWorker &&
      (protocol === "http:" || protocol === "https:")
    ) {
      window.navigator.serviceWorker.register("./sw.js").catch(error => {
        console.error("Çevrimdışı desteği başlatılamadı.", error);
      });
    }

    const installButton = document.getElementById("install-app-btn");
    const iosHint = document.getElementById("ios-install-hint");
    const installControls = document.getElementById("pwa-install-controls");
    if (!installButton || !iosHint || !installControls) return;

    const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
      (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
    iosHint.hidden = !isIOS || isStandalone;
    installControls.hidden = iosHint.hidden;
    installButton.hidden = true;
    this.deferredInstallPrompt = null;

    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      this.deferredInstallPrompt = event;
      installControls.hidden = false;
      installButton.hidden = false;
    });

    installButton.addEventListener("click", async () => {
      const installPrompt = this.deferredInstallPrompt;
      if (!installPrompt) return;

      this.deferredInstallPrompt = null;
      installButton.hidden = true;
      installControls.hidden = iosHint.hidden;
      installButton.disabled = true;
      try {
        await installPrompt.prompt();
        await installPrompt.userChoice;
      } catch (error) {
        console.error("Uygulama yükleme penceresi açılamadı.", error);
      } finally {
        installButton.disabled = false;
      }
    });

    window.addEventListener("appinstalled", () => {
      this.deferredInstallPrompt = null;
      installButton.hidden = true;
      iosHint.hidden = true;
      installControls.hidden = true;
    });
  }

  _bindGlobalEvents() {
    document.querySelectorAll(".mode-card").forEach(card => {
      card.addEventListener("click", () => {
        document.querySelectorAll(".mode-card").forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        this.mode = card.dataset.mode;
      });
    });

    document.getElementById("start-game-btn").addEventListener("click", () => this.startGame());

    // Zoom kontrolleri
    document.getElementById("zoom-in-btn").addEventListener("click", () => this.mapEngine.zoomIn());
    document.getElementById("zoom-out-btn").addEventListener("click", () => this.mapEngine.zoomOut());
    document.getElementById("zoom-reset-btn").addEventListener("click", () => this.mapEngine.resetZoom());

    // Hızlı bölge arama
    const searchInput = document.getElementById("region-search-input");
    const searchResults = document.getElementById("region-search-results");
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLocaleLowerCase("tr-TR");
      searchResults.innerHTML = "";
      if (!q || !this.mapEngine.mapData) {
        searchResults.classList.add("hidden");
        return;
      }
      const matches = this.mapEngine.mapData.regions
        .filter(r => r.name.toLocaleLowerCase("tr-TR").includes(q))
        .slice(0, 7);

      if (matches.length === 0) {
        searchResults.classList.add("hidden");
        return;
      }
      matches.forEach(r => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "search-result-item";
        const badge = r.type === "lake" ? "Göl" : r.type === "sea" ? "Deniz" : `Plaka ${r.plate || ""}`;
        item.innerHTML = `<span>${r.name}</span><small>${badge}</small>`;
        item.addEventListener("click", () => {
          this.mapEngine.focusRegion(r.id);
          searchInput.value = "";
          searchResults.classList.add("hidden");
        });
        searchResults.appendChild(item);
      });
      searchResults.classList.remove("hidden");
    });

    // Hamle onayı & Pas
    document.getElementById("confirm-move-btn").addEventListener("click", () => this.confirmPendingMove());
    document.getElementById("pass-turn-btn").addEventListener("click", () => this.passCurrentStage());
    document.getElementById("toggle-sound-btn").addEventListener("click", () => {
      window.SoundFX.toggleMuted();
      this._updateSoundButton();
    });

    // Tur sonu devam & Tahtayı incele
    document.getElementById("next-round-btn").addEventListener("click", () => this.nextRound());
    document.getElementById("review-next-round-btn").addEventListener("click", () => this.nextRound());
    document.getElementById("inspect-board-btn").addEventListener("click", () => this.enterReviewMode());
    document.getElementById("reopen-summary-btn").addEventListener("click", () => {
      document.getElementById("round-summary-overlay").classList.remove("hidden");
    });

    // Kurallar modalı
    document.getElementById("open-rules-btn").addEventListener("click", () => {
      document.getElementById("rules-modal").classList.remove("hidden");
      this._pauseTurnTimer();
    });
    document.getElementById("close-rules-btn").addEventListener("click", () => {
      document.getElementById("rules-modal").classList.add("hidden");
      this._resumeTurnTimer();
    });

    const leaveLobbyModal = document.getElementById("leave-lobby-modal");
    const closeLeaveLobbyModal = () => this._closeLobbyConfirmation();
    document.getElementById("open-lobby-confirmation-btn").addEventListener("click", () => {
      this._openLobbyConfirmation();
    });
    document.getElementById("cancel-leave-lobby-btn").addEventListener("click", closeLeaveLobbyModal);
    document.getElementById("confirm-leave-lobby-btn").addEventListener("click", () => this.returnToLobby());
    leaveLobbyModal.addEventListener("click", event => {
      if (event.target === leaveLobbyModal) closeLeaveLobbyModal();
    });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || leaveLobbyModal.classList.contains("hidden")) return;
      event.preventDefault();
      closeLeaveLobbyModal();
    });

    // Lobi / Tekrar oyna
    document.getElementById("back-to-lobby-btn").addEventListener("click", () => this.returnToLobby());
    document.getElementById("play-again-btn").addEventListener("click", () => {
      this.returnToLobby();
      this.startGame();
    });
  }

  _openLobbyConfirmation() {
    const modal = document.getElementById("leave-lobby-modal");
    modal.classList.remove("hidden");
    this._pauseTurnTimer();
    this._pauseScheduledTimeouts();
    document.getElementById("cancel-leave-lobby-btn").focus();
  }

  _closeLobbyConfirmation() {
    const modal = document.getElementById("leave-lobby-modal");
    if (modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    this._resumeScheduledTimeouts();
    this._resumeTurnTimer();
    document.getElementById("open-lobby-confirmation-btn").focus();
  }

  returnToLobby() {
    this._clearAllTimers();
    this.gameEnded = false;
    this.totalRounds = 0;
    this.currentRound = 0;
    this.players = [];
    this.deck = [];
    this.currentCard = null;
    this.stageIndex = 0;
    this.roundStartPlayerIndex = 0;
    this.currentRoundStarter = 0;
    this.stageTurnQueue = [];
    this.stageTurnOrdinal = 0;
    this.activePlayerIndex = 0;
    this.actedInCurrentStage = new Set();
    this.isInputLocked = true;
    this.spotlightSequence += 1;
    this.mapPlacements = [];
    this.barPlacements = [[], []];
    this.pendingMove = null;
    this.roundResolved = false;
    this.turnTimerExpired = false;

    document.querySelectorAll(".overlay-backdrop").forEach(overlay => overlay.classList.add("hidden"));
    const lightbox = document.getElementById("card-image-lightbox");
    if (lightbox.open) lightbox.close();
    document.getElementById("review-action-dock").classList.add("hidden");
    document.getElementById("play-action-dock").classList.remove("hidden");
    document.getElementById("bars-container").replaceChildren();
    document.getElementById("active-player-banner").replaceChildren();
    document.getElementById("mini-scoreboard").replaceChildren();
    document.getElementById("final-podium-list").replaceChildren();
    document.getElementById("summary-answers").replaceChildren();
    document.getElementById("summary-scores").replaceChildren();
    document.getElementById("pending-selection-label").textContent = "Haritadan bir bölge seçin";
    document.getElementById("confirm-move-btn").disabled = true;
    document.getElementById("pass-turn-btn").disabled = true;
    document.getElementById("round-indicator").textContent = "Tur 1";
    document.getElementById("card-category").textContent = "";
    document.getElementById("card-title").textContent = "";
    document.getElementById("active-stage-badge").textContent = "SORU 1 / 3 • BÖLGE TAHMİNİ";
    document.getElementById("active-question-text").textContent = "Aktif soru burada görünecek.";
    document.getElementById("active-question-card").dataset.difficulty = "green";
    document.getElementById("card-difficulty-badge").textContent = DIFFICULTY_LABELS.green;
    document.getElementById("card-image").hidden = true;
    document.getElementById("card-image").removeAttribute("src");
    document.getElementById("card-image-preview").hidden = true;
    document.getElementById("card-art-fallback").hidden = false;
    document.getElementById("board-workspace").className = "board-workspace stage-mode-map";
    document.querySelector(".question-banner").classList.remove("is-numeric-card");
    document.getElementById("region-search-input").value = "";
    document.getElementById("region-search-results").classList.add("hidden");
    document.getElementById("region-search-results").replaceChildren();
    document.querySelectorAll("#stage-stepper .stage-pill").forEach((pill, index) => {
      pill.classList.toggle("active", index === 0);
      pill.classList.toggle("completed", false);
      pill.classList.toggle("locked", index !== 0);
    });
    this.mapEngine.clearPreviewSelection();
    this.mapEngine.renderPlacements([], this.players, null);
    this.showScreen("lobby-screen");
    document.getElementById("start-game-btn").focus();
  }

  showScreen(screenId) {
    if (screenId !== "game-screen") this._clearAllTimers();
    document.querySelectorAll(".app-screen").forEach(s => s.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
  }

  startGame() {
    this._clearAllTimers();
    this.gameEnded = false;
    const roundSelection = document.getElementById("round-count").value;
    this.turnDurationSeconds = Number(document.getElementById("turn-duration").value);
    const selectedDifficulty = document.querySelector(".difficulty-choice.is-selected")?.dataset.difficulty;
    this.startingDifficulty = DIFFICULTY_LEVELS.includes(selectedDifficulty) ? selectedDifficulty : "green";
    this.colorProgression = document.getElementById("color-progression").checked;
    const nameInputs = document.querySelectorAll(".player-name-input");
    const typeSelects = document.querySelectorAll(".player-type-select");

    this.players = [];
    let humanOrdinal = 0;
    let botOrdinal = 0;
    nameInputs.forEach((inp, idx) => {
      const isBot = typeSelects[idx].value === "bot";
      const ordinal = isBot ? ++botOrdinal : ++humanOrdinal;
      const defaultName = `${isBot ? "Bot" : "Oyuncu"} ${ordinal}`;
      const name = inp.value.trim().slice(0, 16) || defaultName;
      this.players.push({
        id: `p-${idx}`,
        name,
        isBot,
        color: PLAYER_PALETTE[idx].hex,
        score: 0,
        tokensInHand: 3,
        lastRoundGain: 0
      });
    });
    this.lobbyPlayerDraft.names = Array.from(nameInputs, input => input.value.slice(0, 16));
    this.lobbyPlayerDraft.types = Array.from(typeSelects, select => select.value);
    this._saveLobbyPlayerPreferences();
    assignPlayerInitials(this.players);

    const mapData = window.GAME_MAPS[this.mode];
    this.mapEngine.loadMap(mapData);

    const rawQuestions = this._getQuestionCardsForMode(this.mode);
    const requestedRounds = roundSelection === "all" ? null : parseInt(roundSelection, 10);
    this.deck = this._buildDifficultyDeck(rawQuestions, requestedRounds);
    if (this.deck.length === 0) {
      window.alert(`"${DIFFICULTY_LABELS[this.startingDifficulty]}" seviyesinde ${this.mode} modu için soru kartı bulunamadı.`);
      return;
    }
    this.totalRounds = requestedRounds === null ? this.deck.length : requestedRounds;
    this.currentRound = 0;
    this.roundStartPlayerIndex = 0;
    this.isInputLocked = true;

    this.showScreen("game-screen");
    this.nextRound();
  }

  _getQuestionCardsForMode(mode) {
    const baseCards = window.GAME_QUESTIONS?.[mode];
    if (!Array.isArray(baseCards)) {
      throw new Error(`"${mode}" modu için temel soru destesi yüklenemedi.`);
    }

    const additionalCards = [];
    const packs = window.GAME_QUESTION_PACKS || {};
    const collect = entry => {
      if (!entry) return;
      if (Array.isArray(entry)) {
        entry.forEach(item => {
          if (item && Array.isArray(item.questions)) additionalCards.push(...item.questions);
          else if (item && Array.isArray(item.cards)) additionalCards.push(...item.cards);
          else if (item && typeof item.id === "string") additionalCards.push(item);
        });
      } else if (Array.isArray(entry.questions)) {
        additionalCards.push(...entry.questions);
      } else if (Array.isArray(entry.cards)) {
        additionalCards.push(...entry.cards);
      }
    };

    if (Array.isArray(packs)) {
      packs.filter(pack => pack && pack.mode === mode).forEach(collect);
    } else {
      collect(packs[mode]);
    }

    const cards = [...baseCards, ...additionalCards];
    const ids = new Set();
    cards.forEach(card => {
      if (!card || typeof card.id !== "string" || !card.id) {
        throw new Error(`"${mode}" soru destesindeki her kart benzersiz bir id taşımalıdır.`);
      }
      if (ids.has(card.id)) {
        throw new Error(`"${mode}" soru destesindeki "${card.id}" kart id'si birden fazla kez kullanılmış.`);
      }
      if (!DIFFICULTY_LEVELS.includes(card.difficulty)) {
        throw new Error(`"${card.id}" kartında geçersiz veya eksik difficulty değeri var.`);
      }
      ids.add(card.id);
    });
    return cards;
  }

  _buildDifficultyDeck(cards, roundLimit = null) {
    const startIndex = DIFFICULTY_LEVELS.indexOf(this.startingDifficulty);
    const difficultyOrder = this.colorProgression
      ? DIFFICULTY_LEVELS.slice(startIndex)
      : [this.startingDifficulty];
    const drawOrder = [];
    do {
      const cycle = difficultyOrder.flatMap(difficulty =>
        this._shuffle(cards.filter(card => card.difficulty === difficulty))
      );
      if (cycle.length === 0) break;
      drawOrder.push(...cycle);
    } while (roundLimit !== null && drawOrder.length < roundLimit);
    if (roundLimit !== null) drawOrder.length = Math.min(drawOrder.length, roundLimit);
    return drawOrder.reverse();
  }

  _renderQuestionCard(card) {
    const cardElement = document.getElementById("active-question-card");
    const fallback = document.getElementById("card-art-fallback");
    const image = document.getElementById("card-image");
    cardElement.dataset.difficulty = card.difficulty;
    document.getElementById("card-difficulty-badge").textContent =
      DIFFICULTY_LABELS[card.difficulty];

    fallback.hidden = false;
    image.hidden = true;
    image.alt = `${card.title} görseli`;
    image.dataset.cardId = card.id;
    image.onload = () => {
      if (image.dataset.cardId !== card.id) return;
      fallback.hidden = true;
      image.hidden = false;
    };
    image.onerror = () => {
      if (image.dataset.cardId !== card.id) return;
      image.hidden = true;
      fallback.hidden = false;
      image.removeAttribute("src");
    };

    const imageUrl = typeof card.image === "string" ? card.image.trim() : "";
    if (imageUrl) image.src = imageUrl;
    else image.removeAttribute("src");
  }

  nextRound() {
    document.getElementById("round-summary-overlay").classList.add("hidden");
    document.getElementById("review-action-dock").classList.add("hidden");
    document.getElementById("play-action-dock").classList.remove("hidden");

    if (this.currentRound >= this.totalRounds || this.deck.length === 0) {
      this.endGame();
      return;
    }

    this.currentRound += 1;
    this.currentCard = this.deck.pop();
    this.roundResolved = false;
    this.pendingMove = null;
    this.mapPlacements = [];
    this.barPlacements = [[], []];
    this.players.forEach(player => { player.tokensInHand = 3; });

    // Tur başlangıç oyuncusunu her tur saat yönünde döndür
    this.currentRoundStarter = this.roundStartPlayerIndex % this.players.length;
    this.roundStartPlayerIndex += 1;

    document.getElementById("round-indicator").textContent = `Tur ${this.currentRound} / ${this.totalRounds}`;
    document.getElementById("card-category").textContent = this.currentCard.category;
    document.getElementById("card-title").textContent = this.currentCard.title;
    this._renderQuestionCard(this.currentCard);

    this.mapEngine.clearPreviewSelection();
    this.mapEngine.resetZoom();
    this.mapEngine.renderPlacements([], this.players, null);

    // Daima Aşama 0 (Bölge Sorusu) ile başla — diğer 2 soru tamamen gizli!
    this.startStage(0);
  }

  startStage(stageIdx) {
    this._stopTurnTimer();
    this.turnTimerExpired = false;
    if (stageIdx > 0) window.SoundFX.stageChange();

    this.stageIndex = stageIdx;
    this.isInputLocked = true;
    this.stageTurnOrdinal = 0;
    this.pendingMove = null;
    this.actedInCurrentStage = new Set();

    // Bu aşamada sırayla cevap verecek oyuncu kuyruğu
    this.stageTurnQueue = [];
    for (let i = 0; i < this.players.length; i++) {
      const pIdx = (this.currentRoundStarter + i) % this.players.length;
      this.stageTurnQueue.push(pIdx);
    }

    this._renderStageLayout();
    this._nextTurnInStage();
  }

  _renderStageLayout() {
    const workspace = document.getElementById("board-workspace");
    const questionBanner = document.querySelector(".question-banner");
    const badgeEl = document.getElementById("active-stage-badge");
    const qTextEl = document.getElementById("active-question-text");
    questionBanner.classList.toggle("is-numeric-card", !this.roundResolved && this.stageIndex > 0);

    // Stepper pill durumlarını güncelle
    document.querySelectorAll("#stage-stepper .stage-pill").forEach(pill => {
      const idx = parseInt(pill.dataset.stage, 10);
      pill.classList.remove("active", "completed", "locked");
      if (this.roundResolved) {
        pill.classList.add("completed");
      } else if (idx < this.stageIndex) {
        pill.classList.add("completed");
      } else if (idx === this.stageIndex) {
        pill.classList.add("active");
      } else {
        pill.classList.add("locked");
      }
    });

    if (this.roundResolved) {
      workspace.className = "board-workspace stage-mode-review";
      badgeEl.textContent = "TUR SONU • TÜM CEVAPLAR AÇIKLANDI";
      qTextEl.textContent = "Harita ve her iki sayısal sorunun sonuçları aşağıda işaretlendi.";
      this._renderBars(true);
      return;
    }

    if (this.stageIndex === 0) {
      workspace.className = "board-workspace stage-mode-map";
      badgeEl.textContent = "SORU 1 / 3 • BÖLGE TAHMİNİ";
      qTextEl.textContent = this.currentCard.mapQuestion;
      this.mapEngine.clearPreviewSelection();
    } else {
      const barIdx = this.stageIndex - 1; // 0 veya 1
      const bar = this.currentCard.bars[barIdx];
      workspace.className = "board-workspace stage-mode-bar";
      badgeEl.textContent = `SORU ${this.stageIndex + 1} / 3 • ${barIdx + 1}. SAYISAL TAHMİN`;
      qTextEl.textContent = `${bar.label} (${bar.unit}) nedir? Doğru aralığı tahmin edin.`;
      this._renderBars(false);
    }

    this._animateStageReveal();
  }

  _renderBars(showAllForReview = false) {
    const container = document.getElementById("bars-container");
    container.innerHTML = "";

    // Oyun sırasında YALNIZCA aktif aşamanın sayısal çubuğu çizilir (diğeri asla açılmaz!)
    const indicesToRender = showAllForReview
      ? [0, 1]
      : (this.stageIndex === 1 ? [0] : this.stageIndex === 2 ? [1] : []);

    indicesToRender.forEach(barIdx => {
      const bar = this.currentCard.bars[barIdx];
      const card = document.createElement("div");
      card.className = "bar-card";
      card.innerHTML = `
        <div class="bar-header">
          <span class="bar-title">${barIdx + 1}. Sayısal Soru: ${bar.label}</span>
          <span class="bar-unit">${bar.unit}</span>
        </div>
        <div class="ruler-direction" aria-hidden="true">
          <span>Düşük</span><span class="ruler-direction-line"></span><span>Yüksek</span>
        </div>
        <div class="ruler-tick-scale" aria-hidden="true">
          ${Array.from({ length: 25 }, (_, index) => `<span class="ruler-tick${index % 2 === 0 ? " is-major" : ""}"></span>`).join("")}
        </div>
        <div class="bar-cells" data-bar-idx="${barIdx}"></div>
        ${!showAllForReview ? '<p class="bar-helper-note">Tam isabet <strong>+7 puan</strong>, bir sol veya bir sağ komşu kutucuk <strong>+3 puan</strong> kazandırır.</p>' : ''}
      `;

      const cellsWrapper = card.querySelector(".bar-cells");
      bar.ranges.forEach((rangeLabel, rangeIdx) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "bar-cell";
        cell.disabled = showAllForReview;
        cell.setAttribute("aria-label", `${rangeLabel}, ${bar.label}`);

        const existing = this.barPlacements[barIdx].find(x => x.rangeIndex === rangeIdx);
        if (existing) {
          const pl = this.players.find(p => p.id === existing.playerId);
          cell.classList.add("is-occupied");
          cell.innerHTML = `
            <span class="range-text">${rangeLabel}</span>
            <span class="bar-token" style="--token-color:${pl.color}">${escapeHTML(pl.initials)}</span>
          `;
        } else {
          cell.innerHTML = `<span class="range-text">${rangeLabel}</span>`;
        }

        if (this.roundResolved) {
          if (rangeIdx === bar.answerIndex) {
            cell.classList.add("is-correct");
          } else if (Math.abs(rangeIdx - bar.answerIndex) === 1) {
            cell.classList.add("is-neighbor");
          }
        }

        if (
          !showAllForReview &&
          this.pendingMove &&
          this.pendingMove.type === "bar" &&
          this.pendingMove.barIndex === barIdx &&
          this.pendingMove.rangeIndex === rangeIdx
        ) {
          cell.classList.add("is-preview");
        }

        cell.addEventListener("click", () => {
          if (this.roundResolved || this.isInputLocked) return;
          const activePlayer = this.players[this.activePlayerIndex];
          if (activePlayer.isBot) return;
          if (existing) {
            this._showToast("Bu kutucukta zaten başka bir oyuncunun pulu var!");
            return;
          }
          this.pendingMove = {
            type: "bar",
            barIndex: barIdx,
            rangeIndex: rangeIdx,
            label: `${bar.label}: ${rangeLabel}`
          };
          window.SoundFX.select();
          this._renderBars(false);
          this._updateActionDock();
        });

        cellsWrapper.appendChild(cell);
      });

      container.appendChild(card);
    });
  }

  handleMapRegionPreview(region) {
    if (this.roundResolved || this.isInputLocked || this.stageIndex !== 0) return;
    const activePlayer = this.players[this.activePlayerIndex];
    if (activePlayer.isBot) return;

    const alreadyOccupied = this.mapPlacements.some(p => p.regionId === region.id);
    if (alreadyOccupied) {
      this._showToast(`${region.name} üzerinde zaten başka bir oyuncunun pulu var!`);
      return;
    }

    this.pendingMove = {
      type: "map",
      regionId: region.id,
      label: `Bölge: ${region.name}`
    };
    window.SoundFX.select();
    this._updateActionDock();
  }

  confirmPendingMove() {
    if (!this.pendingMove || this.roundResolved || this.isInputLocked) return;
    const player = this.players[this.activePlayerIndex];
    if (player.tokensInHand <= 0) return;
    this._stopTurnTimer();

    if (this.stageIndex === 0 && this.pendingMove.type === "map") {
      this.mapPlacements.push({
        regionId: this.pendingMove.regionId,
        playerId: player.id
      });
      this.mapEngine.clearPreviewSelection();
      this.mapEngine.renderPlacements(this.mapPlacements, this.players, null);
    } else if (this.stageIndex > 0 && this.pendingMove.type === "bar") {
      this.barPlacements[this.pendingMove.barIndex].push({
        rangeIndex: this.pendingMove.rangeIndex,
        playerId: player.id
      });
      this._renderBars(false);
    }

    window.SoundFX.placeToken();
    player.tokensInHand -= 1;
    this.actedInCurrentStage.add(player.id);
    this.pendingMove = null;

    this._nextTurnInStage();
  }

  passCurrentStage(reason = null, internal = false) {
    if (this.roundResolved || (this.isInputLocked && !internal)) return;
    this._stopTurnTimer();
    window.SoundFX.pass();
    const player = this.players[this.activePlayerIndex];
    this.actedInCurrentStage.add(player.id);
    this.pendingMove = null;
    this.mapEngine.clearPreviewSelection();
    this._showToast(reason || `${player.name} bu soruda pas geçti.`);
    this._nextTurnInStage();
  }

  _nextTurnInStage() {
    // Kuyruk bittiyse bir sonraki soruya geç (veya 3. soru bittiyse turu değerlendir)
    if (this.stageTurnQueue.length === 0) {
      this._stopTurnTimer();
      this.isInputLocked = true;
      this.pendingMove = null;
      this._updateHUD();
      if (this.stageIndex < 2) {
        const nextStage = this.stageIndex + 1;
        this._showToast(`Soru ${nextStage + 1} / 3 açılıyor...`);
        this._scheduleTimeout(() => {
          if (!this.roundResolved) this.startStage(nextStage);
        }, 700);
      } else {
        this._scheduleTimeout(() => this.resolveRound(), 550);
      }
      return;
    }

    this.activePlayerIndex = this.stageTurnQueue.shift();
    const player = this.players[this.activePlayerIndex];
    this.stageTurnOrdinal += 1;
    this.isInputLocked = true;
    this._showTurnSpotlight(player, this.stageTurnOrdinal === 1);

    // Oyuncunun elinde pul kalmadıysa bu aşamayı otomatik pas geç
    if (player.tokensInHand <= 0) {
      this._stopTurnTimer();
      window.SoundFX.pass();
      this.actedInCurrentStage.add(player.id);
      this._showToast(`${player.name} elinde pul kalmadığı için pas geçildi.`);
      this._updateHUD();
      this._scheduleTimeout(() => this._nextTurnInStage(), 550);
      return;
    }

    this._updateHUD();
    if (player.isBot) {
      this._stopTurnTimer();
      this._checkBotTurn();
      return;
    }

    const hasMultipleHumans = this.players.filter(item => !item.isBot).length > 1;
    if (hasMultipleHumans) {
      const expectedPlayerIndex = this.activePlayerIndex;
      this._scheduleTimeout(() => {
        if (this.roundResolved || this.activePlayerIndex !== expectedPlayerIndex) return;
        this.isInputLocked = false;
        this._hideTurnSpotlight();
        this._updateHUD();
        this._startTurnTimer();
      }, 1200);
    } else {
      this.isInputLocked = false;
      this._updateHUD();
      this._startTurnTimer();
    }
  }

  _checkBotTurn() {
    const player = this.players[this.activePlayerIndex];
    if (!player || !player.isBot || this.roundResolved) return;

    this._scheduleTimeout(() => {
      if (this.roundResolved) return;

      if (this.stageIndex === 0) {
        // AŞAMA 1: Sadece Harita Tahmini
        const correctId = this.currentCard.mapAnswers[0];
        const correctRegion = this.mapEngine.regionsById[correctId];
        const smartPool = [...this.currentCard.mapAnswers, ...(correctRegion ? correctRegion.neighbors : [])];
        const allIds = this.mapEngine.mapData.regions.map(r => r.id);

        let chosenId = null;
        if (Math.random() < 0.68) {
          const freeSmart = smartPool.filter(id => !this.mapPlacements.some(p => p.regionId === id));
          if (freeSmart.length > 0) {
            chosenId = freeSmart[Math.floor(Math.random() * freeSmart.length)];
          }
        }
        if (!chosenId) {
          const freeAll = allIds.filter(id => !this.mapPlacements.some(p => p.regionId === id));
          if (freeAll.length > 0) {
            chosenId = freeAll[Math.floor(Math.random() * freeAll.length)];
          }
        }

        if (chosenId) {
          this.mapPlacements.push({ regionId: chosenId, playerId: player.id });
          player.tokensInHand -= 1;
          this.actedInCurrentStage.add(player.id);
          window.SoundFX.placeToken();
          this.mapEngine.renderPlacements(this.mapPlacements, this.players, null);
          this._showToast(`${player.name}: ${this.mapEngine.regionsById[chosenId].name}`);
          this._nextTurnInStage();
          return;
        }
      } else {
        // AŞAMA 2 veya 3: Sadece Aktif Sayısal Çubuk
        const barIdx = this.stageIndex - 1;
        const bar = this.currentCard.bars[barIdx];
        const occupied = new Set(this.barPlacements[barIdx].map(x => x.rangeIndex));
        const smartOffsets = [0, -1, 1, -2, 2];
        let chosenRange = null;

        if (Math.random() < 0.72) {
          for (const off of this._shuffle(smartOffsets)) {
            const idx = bar.answerIndex + off;
            if (idx >= 0 && idx < bar.ranges.length && !occupied.has(idx)) {
              chosenRange = idx;
              break;
            }
          }
        }
        if (chosenRange === null) {
          const free = [];
          for (let i = 0; i < bar.ranges.length; i++) {
            if (!occupied.has(i)) free.push(i);
          }
          if (free.length > 0) {
            chosenRange = free[Math.floor(Math.random() * free.length)];
          }
        }

        if (chosenRange !== null) {
          this.barPlacements[barIdx].push({ rangeIndex: chosenRange, playerId: player.id });
          player.tokensInHand -= 1;
          this.actedInCurrentStage.add(player.id);
          window.SoundFX.placeToken();
          this._renderBars(false);
          this._showToast(`${player.name}: ${bar.ranges[chosenRange]}`);
          this._nextTurnInStage();
          return;
        }
      }

      this.passCurrentStage(null, true);
    }, 650);
  }

  _showTurnSpotlight(player, isFirstTurn) {
    const spotlight = document.getElementById("turn-spotlight");
    const multipleHumans = this.players.filter(item => !item.isBot).length > 1;
    const eyebrow = isFirstTurn
      ? `SORU ${this.stageIndex + 1}/3 • İLK CEVAP`
      : `SORU ${this.stageIndex + 1}/3 • SIRA DEĞİŞTİ`;
    const message = player.isBot
      ? "Akıllı bot düşünüyor…"
      : multipleHumans
        ? "Sıran hazır — başlayabilirsin."
        : "Tahminini yap veya pas geç.";

    spotlight.style.setProperty("--spotlight-color", player.color);
    spotlight.querySelector(".spotlight-eyebrow").textContent = eyebrow;
    spotlight.querySelector(".spotlight-player-name").textContent = player.name;
    spotlight.querySelector(".spotlight-message").textContent = message;
    spotlight.classList.remove("hidden");
    spotlight.classList.remove("is-visible");
    void spotlight.offsetWidth;
    spotlight.classList.add("is-visible");

    const sequence = ++this.spotlightSequence;
    this._scheduleTimeout(() => {
      if (sequence === this.spotlightSequence) this._hideTurnSpotlight();
    }, multipleHumans && !player.isBot ? 1200 : 900);
  }

  _hideTurnSpotlight() {
    this.spotlightSequence += 1;
    const spotlight = document.getElementById("turn-spotlight");
    spotlight.classList.remove("is-visible");
    spotlight.classList.add("hidden");
  }

  _syncInteractionLocks() {
    const active = this.players[this.activePlayerIndex];
    const unavailable = this.isInputLocked || this.roundResolved || !active || active.isBot;
    const mapWrapper = document.getElementById("map-viewport-wrapper");
    mapWrapper.classList.toggle("is-input-locked", unavailable || this.stageIndex !== 0);

    document.querySelectorAll(".bar-cells").forEach(cells => {
      const isActiveBar = Number(cells.dataset.barIdx) === this.stageIndex - 1;
      cells.classList.toggle("is-input-locked", unavailable || !isActiveBar);
      cells.setAttribute("aria-disabled", String(unavailable || !isActiveBar));
    });
  }

  resolveRound() {
    this._stopTurnTimer();
    this.isInputLocked = true;
    this.roundResolved = true;

    const correctIds = new Set(this.currentCard.mapAnswers);
    const neighborIds = new Set();
    correctIds.forEach(cid => {
      const reg = this.mapEngine.regionsById[cid];
      if (reg) {
        reg.neighbors.forEach(nid => {
          if (!correctIds.has(nid)) neighborIds.add(nid);
        });
      }
    });

    this.mapEngine.renderPlacements(this.mapPlacements, this.players, {
      correctIds: [...correctIds],
      neighborIds: [...neighborIds]
    });

    const roundSummary = this.players.map(p => ({
      player: p,
      gained: 0,
      breakdown: [
        { label: "Bölge", pts: null },
        { label: "1. Sayısal", pts: null },
        { label: "2. Sayısal", pts: null }
      ]
    }));

    // 1. Bölge Puanlaması
    this.mapPlacements.forEach(pl => {
      const entry = roundSummary.find(s => s.player.id === pl.playerId);
      if (correctIds.has(pl.regionId)) {
        entry.gained += 7;
        entry.breakdown[0].pts = 7;
      } else if (neighborIds.has(pl.regionId)) {
        entry.gained += 3;
        entry.breakdown[0].pts = 3;
      } else {
        entry.breakdown[0].pts = 0;
      }
    });

    // 2 & 3. Sayısal Çubuk Puanlamaları
    this.barPlacements.forEach((placements, bIdx) => {
      const ansIdx = this.currentCard.bars[bIdx].answerIndex;
      placements.forEach(pl => {
        const entry = roundSummary.find(s => s.player.id === pl.playerId);
        const diff = Math.abs(pl.rangeIndex - ansIdx);
        if (diff === 0) {
          entry.gained += 7;
          entry.breakdown[bIdx + 1].pts = 7;
        } else if (diff === 1) {
          entry.gained += 3;
          entry.breakdown[bIdx + 1].pts = 3;
        } else {
          entry.breakdown[bIdx + 1].pts = 0;
        }
      });
    });

    roundSummary.forEach(s => {
      s.player.score += s.gained;
      s.player.lastRoundGain = s.gained;
    });

    window.SoundFX.roundReveal(roundSummary.some(s => s.gained > 0));
    this._renderStageLayout();
    this._updateHUD();
    this._showRoundSummaryModal(roundSummary, [...correctIds]);
  }

  enterReviewMode() {
    this.isInputLocked = true;
    document.getElementById("round-summary-overlay").classList.add("hidden");
    document.getElementById("play-action-dock").classList.add("hidden");
    document.getElementById("review-action-dock").classList.remove("hidden");
    document.getElementById("review-next-round-btn").textContent =
      this.currentRound >= this.totalRounds ? "Final Sıralamasını Gör" : "Sonraki Tura Geç";
  }

  _showRoundSummaryModal(summary, correctIds) {
    const correctNames = correctIds
      .map(id => this.mapEngine.regionsById[id]?.name || id)
      .join(", ");

    const answersHtml = `
      <div class="answer-box">
        <div><strong>1. Bölge Cevabı:</strong> <span class="badge-green">${correctNames}</span></div>
        ${this.currentCard.bars.map((b, i) => `
          <div><strong>${i + 2}. ${b.label}:</strong> <span class="badge-green">${b.ranges[b.answerIndex]}</span></div>
        `).join("")}
        <p class="fact-text">${this.currentCard.fact}</p>
      </div>
    `;

    const rowsHtml = summary
      .sort((a, b) => b.gained - a.gained)
      .map(s => {
        const pills = s.breakdown.map(b => {
          if (b.pts === null) return `<span class="bd-pill">${b.label}: Pas</span>`;
          return `<span class="bd-pill pts-${b.pts}">${b.label}: +${b.pts}</span>`;
        }).join("");

        return `
          <div class="summary-player-row">
            <div class="sp-left">
              <div class="sp-name-line">
                <span class="color-dot" style="background:${s.player.color}"></span>
                <strong>${escapeHTML(s.player.name)}</strong>
              </div>
              <div class="sp-breakdown">${pills}</div>
            </div>
            <div class="sp-right">
              <span class="gained-pts">+${s.gained} Puan</span>
              <small>Toplam: ${s.player.score} puan</small>
            </div>
          </div>
        `;
      }).join("");

    document.getElementById("summary-title").textContent = `${this.currentCard.title} — Tur Sonucu`;
    document.getElementById("summary-answers").innerHTML = answersHtml;
    document.getElementById("summary-scores").innerHTML = rowsHtml;
    document.getElementById("next-round-btn").textContent =
      this.currentRound >= this.totalRounds ? "Final Sıralamasını Gör" : "Sonraki Tura Geç";

    document.getElementById("round-summary-overlay").classList.remove("hidden");
  }

  endGame() {
    if (this.gameEnded) return;
    this.gameEnded = true;
    this._clearAllTimers();
    window.SoundFX.victory();
    const sorted = [...this.players].sort((a, b) => b.score - a.score);
    const podiumContainer = document.getElementById("final-podium-list");
    podiumContainer.innerHTML = sorted.map((p, idx) => `
      <div class="podium-row ${idx === 0 ? "is-winner" : ""}">
        <span class="rank-num">#${idx + 1}</span>
        <span class="color-dot" style="background:${p.color}"></span>
        <span class="podium-name">${escapeHTML(p.name)}</span>
        <strong class="podium-score">${p.score} Puan</strong>
      </div>
    `).join("");

    this.showScreen("gameover-screen");
  }

  _updateHUD() {
    const active = this.players[this.activePlayerIndex];
    const banner = document.getElementById("active-player-banner");
    if (this.roundResolved) {
      banner.innerHTML = `<span><strong>Tur Değerlendirildi</strong></span>`;
    } else {
      banner.innerHTML = `
        <span class="color-dot" style="background:${active.color}"></span>
        <span>Sıra:</span>
        <strong class="active-player-name" title="${escapeHTML(active.name)}">${escapeHTML(active.name)}</strong>
        <span class="token-pill">Kalan: <strong>${active.tokensInHand}</strong> pul</span>
      `;
    }

    const scoreboard = document.getElementById("mini-scoreboard");
    const rankedPlayers = [...this.players].sort((a, b) =>
      b.score - a.score || this.players.indexOf(a) - this.players.indexOf(b)
    );
    scoreboard.innerHTML = `
      <span class="scoreboard-heading">PUAN SIRALAMASI</span>
      ${rankedPlayers.map((p, rank) => `
      <div class="mini-score-chip ${p.id === active?.id && !this.roundResolved ? "is-active" : ""} ${this.actedInCurrentStage.has(p.id) && !this.roundResolved ? "is-done" : ""}">
        <span class="score-rank">${rank + 1}.</span>
        <span class="color-dot" style="background:${p.color}"></span>
        <span class="score-player-name" title="${escapeHTML(p.name)}">${escapeHTML(p.name)}</span>
        <strong class="score-value">${p.score}</strong>
        <small class="score-gain" title="Son tur kazanımı" aria-label="Son tur kazanımı: +${p.lastRoundGain}">Tur +${p.lastRoundGain}</small>
      </div>
      `).join("")}
    `;

    this._syncInteractionLocks();
    this._updateActionDock();
  }

  _updateSoundButton() {
    const button = document.getElementById("toggle-sound-btn");
    const muted = window.SoundFX.muted;
    button.textContent = muted ? "Ses Kapalı" : "Ses Açık";
    button.setAttribute("aria-pressed", String(!muted));
    button.setAttribute("aria-label", muted ? "Ses efektlerini aç" : "Ses efektlerini kapat");
  }

  _animateStageReveal() {
    const strip = document.querySelector(".active-question-strip");
    strip.classList.remove("is-stage-opening");
    void strip.offsetWidth;
    strip.classList.add("is-stage-opening");
  }

  _canRunTurnTimer() {
    const player = this.players[this.activePlayerIndex];
    return this.turnDurationSeconds > 0 &&
      player &&
      !player.isBot &&
      !this.roundResolved &&
      document.getElementById("game-screen").classList.contains("active") &&
      document.getElementById("rules-modal").classList.contains("hidden") &&
      document.getElementById("leave-lobby-modal").classList.contains("hidden");
  }

  _startTurnTimer() {
    this._stopTurnTimer();
    const player = this.players[this.activePlayerIndex];
    if (
      this.turnDurationSeconds <= 0 ||
      !player ||
      player.isBot ||
      this.roundResolved ||
      !document.getElementById("game-screen").classList.contains("active")
    ) return;

    this.turnTimerArmed = true;
    this.turnTimerExpired = false;
    this.turnTimerRemainingMs = this.turnDurationSeconds * 1000;
    this.turnTimerLastSecond = Math.ceil(this.turnTimerRemainingMs / 1000);
    if (
      document.getElementById("rules-modal").classList.contains("hidden") &&
      document.getElementById("leave-lobby-modal").classList.contains("hidden")
    ) {
      this._resumeTurnTimer();
    } else {
      this._updateTurnTimerDisplay(this.turnTimerRemainingMs);
    }
  }

  _resumeTurnTimer() {
    if (!this.turnTimerArmed || this.turnTimerInterval !== null || !this._canRunTurnTimer()) return;
    if (this.turnTimerRemainingMs <= 0) {
      this._expireTurn();
      return;
    }

    this.turnTimerDeadline = performance.now() + this.turnTimerRemainingMs;
    this._updateTurnTimerDisplay(this.turnTimerRemainingMs);
    this.turnTimerInterval = window.setInterval(() => {
      const remaining = Math.max(0, this.turnTimerDeadline - performance.now());
      this.turnTimerRemainingMs = remaining;
      this._updateTurnTimerDisplay(remaining);
      if (remaining <= 0) this._expireTurn();
    }, 100);
  }

  _pauseTurnTimer() {
    if (this.turnTimerInterval === null) return;
    this.turnTimerRemainingMs = Math.max(0, this.turnTimerDeadline - performance.now());
    window.clearInterval(this.turnTimerInterval);
    this.turnTimerInterval = null;
    this.turnTimerDeadline = 0;
    if (this.turnTimerRemainingMs <= 0) {
      this._expireTurn();
      return;
    }
    this._updateTurnTimerDisplay(this.turnTimerRemainingMs);
  }

  _stopTurnTimer() {
    if (this.turnTimerInterval !== null) {
      window.clearInterval(this.turnTimerInterval);
      this.turnTimerInterval = null;
    }
    this.turnTimerDeadline = 0;
    this.turnTimerRemainingMs = 0;
    this.turnTimerLastSecond = null;
    this.turnTimerArmed = false;
    const timer = document.getElementById("turn-timer");
    timer.classList.add("hidden");
    timer.classList.remove("is-warning", "is-danger");
    document.getElementById("turn-timer-progress").style.transform = "scaleX(0)";
  }

  _updateTurnTimerDisplay(remainingMs) {
    const timer = document.getElementById("turn-timer");
    const seconds = Math.max(0, Math.ceil(remainingMs / 1000));
    const progress = Math.max(0, remainingMs / (this.turnDurationSeconds * 1000));

    timer.classList.remove("hidden");
    timer.classList.toggle("is-warning", seconds <= 10 && seconds > 5);
    timer.classList.toggle("is-danger", seconds <= 5);
    document.getElementById("turn-timer-value").textContent = String(seconds);
    document.getElementById("turn-timer-progress").style.transform = `scaleX(${progress})`;

    if (seconds !== this.turnTimerLastSecond) {
      if (seconds > 0 && seconds <= 5) window.SoundFX.tickWarning();
      this.turnTimerLastSecond = seconds;
    }
  }

  _expireTurn() {
    if (this.turnTimerExpired || this.roundResolved) return;
    const player = this.players[this.activePlayerIndex];
    if (!player || player.isBot) {
      this._stopTurnTimer();
      return;
    }

    this.turnTimerExpired = true;
    this._stopTurnTimer();
    this.passCurrentStage("Süre doldu! Pas geçildi.");
  }

  _scheduleTimeout(callback, delay) {
    const timeout = {
      id: null,
      callback,
      remainingMs: delay,
      deadline: 0
    };
    this.scheduledTimeouts.add(timeout);
    if (!this.scheduledTimeoutsPaused) this._armScheduledTimeout(timeout);
    return timeout.id;
  }

  _armScheduledTimeout(timeout) {
    timeout.deadline = performance.now() + timeout.remainingMs;
    timeout.id = window.setTimeout(() => {
      this.scheduledTimeouts.delete(timeout);
      timeout.id = null;
      timeout.callback();
    }, timeout.remainingMs);
  }

  _pauseScheduledTimeouts() {
    if (this.scheduledTimeoutsPaused) return;
    this.scheduledTimeoutsPaused = true;
    this.scheduledTimeouts.forEach(timeout => {
      if (timeout.id === null) return;
      timeout.remainingMs = Math.max(0, timeout.deadline - performance.now());
      window.clearTimeout(timeout.id);
      timeout.id = null;
    });
  }

  _resumeScheduledTimeouts() {
    if (!this.scheduledTimeoutsPaused) return;
    this.scheduledTimeoutsPaused = false;
    this.scheduledTimeouts.forEach(timeout => this._armScheduledTimeout(timeout));
  }

  _clearAllTimers() {
    this._stopTurnTimer();
    this.scheduledTimeouts.forEach(timeout => {
      if (timeout.id !== null) window.clearTimeout(timeout.id);
    });
    this.scheduledTimeouts.clear();
    this.scheduledTimeoutsPaused = false;
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    document.getElementById("toast-message").classList.remove("show");
    this.isInputLocked = true;
    this._hideTurnSpotlight();
  }

  _updateActionDock() {
    const active = this.players[this.activePlayerIndex];
    const previewLabel = document.getElementById("pending-selection-label");
    const confirmBtn = document.getElementById("confirm-move-btn");
    const passBtn = document.getElementById("pass-turn-btn");

    this._syncInteractionLocks();
    if (this.roundResolved) {
      previewLabel.textContent = "Tur tamamlandı";
      confirmBtn.disabled = true;
      passBtn.disabled = true;
      return;
    }

    if (!active || active.isBot) {
      previewLabel.textContent = active
        ? `${active.name} bu soru için düşünüyor...`
        : "Aktif oyuncu yok";
      confirmBtn.disabled = true;
      passBtn.disabled = true;
      return;
    }

    if (this.isInputLocked) {
      previewLabel.textContent = "Sıra geçişi — kısa süre bekleyin";
      confirmBtn.disabled = true;
      passBtn.disabled = true;
      return;
    }

    passBtn.disabled = false;
    if (this.pendingMove) {
      previewLabel.innerHTML = `Seçilen: <strong>${this.pendingMove.label}</strong>`;
      confirmBtn.disabled = false;
    } else {
      previewLabel.textContent =
        this.stageIndex === 0
          ? "Haritadan bir il, göl veya deniz seçin (ya da Pas Geçin)"
          : "Yukarıdaki sayısal çubuktan bir aralık seçin (ya da Pas Geçin)";
      confirmBtn.disabled = true;
    }
  }

  _showToast(msg) {
    const toast = document.getElementById("toast-message");
    toast.textContent = msg;
    toast.classList.add("show");
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
      this.toastTimer = null;
    }, 2300);
  }

  _shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
}

window.addEventListener("DOMContentLoaded", () => {
  window.gameApp = new MeridyenGame();
});

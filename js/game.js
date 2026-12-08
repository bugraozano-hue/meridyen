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

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6D2B79F5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function parseRulerNumber(value) {
  const original = String(value).trim();
  const eraMatch = /(?:^|\s)(MÖ|MS)(?=\s|$)/i.exec(original);
  const text = original
    .replace(/\([^)]*\)/g, "")
    .replace(/[~≈+]/g, "")
    .replace(/yaklaşık|civarında|üzeri|üstü|fazla|en az/gi, "")
    .replace(/MÖ|MS/gi, "")
    .replace(/\b(?:yy|yüzyıl)\b/gi, "")
    .replace(/[%‰]/g, "")
    .trim();

  const parseLocaleNumber = token => {
    let number = token.trim().replace(/\s/g, "");
    if (!/^[+-]?\d[\d.,]*$/.test(number)) {
      throw new Error(`Cetvel seçeneği sayısal değil: "${value}"`);
    }
    const sign = number.startsWith("-") ? -1 : 1;
    number = number.replace(/^[+-]/, "");
    if (number.includes(",")) {
      const decimalIndex = number.lastIndexOf(",");
      const integerPart = number.slice(0, decimalIndex).replace(/[.,]/g, "");
      const fractionPart = number.slice(decimalIndex + 1).replace(/[.,]/g, "");
      return sign * Number(`${integerPart || "0"}.${fractionPart || "0"}`);
    }
    if (number.includes(".")) {
      const groups = number.split(".");
      const thousandsGrouped = groups.length > 1 &&
        groups.slice(1).every(group => group.length === 3) &&
        groups[0].length <= 3;
      if (thousandsGrouped) return sign * Number(groups.join(""));
      const decimalIndex = number.lastIndexOf(".");
      return sign * Number(`${number.slice(0, decimalIndex).replace(/\./g, "")}.${number.slice(decimalIndex + 1)}`);
    }
    return sign * Number(number);
  };

  const range = /^\s*([+-]?\d[\d.,]*)\s*[-–—−]\s*([+-]?\d[\d.,]*)/.exec(text);
  const number = /^\s*([+-]?\d[\d.,]*)/.exec(text);
  if (!range && !number) throw new Error(`Cetvel seçeneği çözümlenemedi: "${value}"`);

  const parsed = range
    ? (parseLocaleNumber(range[1]) + parseLocaleNumber(range[2])) / 2
    : parseLocaleNumber(number[1]);
  if (!Number.isFinite(parsed)) throw new Error(`Cetvel seçeneği geçersiz: "${value}"`);
  if (eraMatch && eraMatch[1].toLocaleUpperCase("tr-TR") === "MÖ") return -Math.abs(parsed);
  if (eraMatch && eraMatch[1].toLocaleUpperCase("tr-TR") === "MS") return Math.abs(parsed);
  return parsed;
}

function getRulerPrecision(bar) {
  if (Number.isInteger(bar.displayPrecision) && bar.displayPrecision >= 0 && bar.displayPrecision <= 6) {
    return bar.displayPrecision;
  }
  const counts = new Map();
  bar.ranges.forEach(value => {
    const parsed = parseRulerNumber(value);
    const precision = (String(parsed).split(".")[1] || "").length;
    counts.set(precision, (counts.get(precision) || 0) + 1);
  });
  return [...counts.entries()]
    .sort((left, right) => right[1] - left[1] || left[0] - right[0])[0]?.[0] || 0;
}

function normalizeQuestionText(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\u0131/g, "i")
    .toLowerCase();
}

function isCalendarYearQuestion(bar, questionTitle = "") {
  const unitKey = normalizeQuestionText(bar.unit || "").trim();
  const isCentury = unitKey === "yuzyil" || unitKey === "yy";
  if (isCentury) return false;

  const description = normalizeQuestionText(`${questionTitle} ${bar.label || ""}`);
  const isDurationQuestion =
    /(?:^|[^a-z0-9])(?:omur\w*|omr\w*|yas(?:i|inda|indaki|ina|inin|lari|lar)?|sure(?:si|sini|leri|lerin|since)?|surdu\w*|kac\s+yil|yilda\s+bir|dongu\w*|aralig\w*)(?=$|[^a-z0-9])/
      .test(description);
  if (isDurationQuestion) return false;

  const isYearUnit = unitKey === "yil" || unitKey === "mo" || unitKey === "ms";
  const hasEraValue = bar.ranges.some(value =>
    /(?:^|\s)(?:MÖ|MS)(?=\s|$)/i.test(String(value)));
  return isYearUnit || bar.dateScale === true || hasEraValue;
}

function getYearValues(bar) {
  const unitKey = String(bar.unit || "").trim().toLocaleLowerCase("tr-TR");
  return bar.ranges.map(value => {
    const parsed = parseRulerNumber(value);
    return unitKey === "mö" ? -Math.abs(parsed) : parsed;
  });
}

function getDisplayYearValue(bar, numericValue) {
  if (numericValue !== 0) return numericValue;
  const yearValues = getYearValues(bar);
  const zeroIndex = yearValues.findIndex(value => value === 0);
  if (zeroIndex >= 0) {
    for (let distance = 1; distance < yearValues.length; distance += 1) {
      const before = yearValues[zeroIndex - distance];
      const after = yearValues[zeroIndex + distance];
      if (before !== undefined && before !== 0) return Math.sign(before);
      if (after !== undefined && after !== 0) return Math.sign(after);
    }
  }
  return yearValues.some(value => value < 0) ? -1 : 1;
}

function formatRulerValue(bar, value, questionTitle = "") {
  const numericValue = parseRulerNumber(value);
  const precision = getRulerPrecision(bar);
  const rawUnit = String(bar.unit || "").trim();
  const unitKey = rawUnit.toLocaleLowerCase("tr-TR");
  const isCentury = unitKey === "yüzyıl" || unitKey === "yy";
  const isCalendarYear = isCalendarYearQuestion(bar, questionTitle);
  const isDateScale = isCentury || isCalendarYear &&
    (bar.dateScale === true || unitKey === "mö" || unitKey === "ms");

  if (isCalendarYear) {
    const yearValues = getYearValues(bar);
    const showEra = yearValues.some(year => year < 0) ||
      Math.min(...yearValues) < 1000;
    const displayValue = getDisplayYearValue(bar, numericValue);
    const formattedYear = new Intl.NumberFormat("tr-TR", {
      useGrouping: false,
      minimumFractionDigits: precision,
      maximumFractionDigits: precision
    }).format(Math.abs(displayValue));
    if (displayValue < 0 || unitKey === "mö") return `MÖ ${formattedYear}`;
    return showEra ? `MS ${formattedYear}` : formattedYear;
  }

  const formattedNumber = new Intl.NumberFormat("tr-TR", {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision
  }).format(isDateScale ? Math.abs(numericValue) : numericValue);

  if (isDateScale) {
    const era = numericValue < 0 || unitKey === "mö" ? "MÖ" : "MS";
    return isCentury ? `${era} ${formattedNumber}. yy` : `${era} ${formattedNumber}`;
  }
  if (!rawUnit) return formattedNumber;
  const displayUnit = ({
    metre: "m",
    meter: "m",
    kilometre: "km",
    kilometer: "km",
    centimetre: "cm",
    centimeter: "cm",
    milimetre: "mm",
    millimeter: "mm",
    derece: "°",
    dakika: "dk",
    saniye: "sn",
    yıl: "yıl",
    yil: "yıl"
  })[unitKey] || rawUnit;
  if (displayUnit === "%" || displayUnit === "‰" || displayUnit === "°") {
    return `${formattedNumber}${displayUnit}`;
  }
  return `${formattedNumber} ${displayUnit}`;
}

function formatExactAnswer(bar, exactAnswer, questionTitle = "") {
  const answer = String(exactAnswer);
  if (!isCalendarYearQuestion(bar, questionTitle)) return answer;
  return answer.replace(/\b(?:MÖ|MS)?\s*\d[\d.,]*/gi, value =>
    formatRulerValue(bar, value.trim(), questionTitle));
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
    this.onlineMatch = false;
    this.onlineRoom = null;
    this.onlineSeed = null;
    this.onlineRandom = null;
    this.onlineActionPending = false;
    this.onlinePaused = false;
    this.onlinePauseInfo = null;
    this.onlinePauseTimerWasArmed = false;
    this.onlinePauseWasInputLocked = true;
    this.isApplyingOnlineAction = false;
    this.isReplaying = false;
    this.onlineLastSeq = 0;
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
    document.getElementById("pause-online-match-btn").addEventListener("click", () => {
      this._requestOnlinePause();
    });
    document.getElementById("resume-online-match-btn").addEventListener("click", () => {
      this._requestOnlineResume();
    });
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
      if (!this.onlineMatch) this._pauseTurnTimer();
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
    document.getElementById("confirm-leave-lobby-btn").addEventListener("click", () => this._confirmLobbyExit());
    document.getElementById("return-to-online-room-btn").addEventListener("click", () => this._returnOnlineToRoom());
    document.getElementById("leave-online-match-btn").addEventListener("click", () => this._leaveOnlineMatch());
    leaveLobbyModal.addEventListener("click", event => {
      if (event.target === leaveLobbyModal) closeLeaveLobbyModal();
    });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || leaveLobbyModal.classList.contains("hidden")) return;
      event.preventDefault();
      closeLeaveLobbyModal();
    });

    // Lobi / Tekrar oyna
    document.getElementById("back-to-lobby-btn").addEventListener("click", () => {
      if (this.onlineMatch) this._openLobbyConfirmation();
      else this.returnToLobby();
    });
    document.getElementById("play-again-btn").addEventListener("click", () => {
      if (this.onlineMatch) {
        this._openLobbyConfirmation();
        return;
      }
      this.returnToLobby();
      this.startGame();
    });
  }

  _openLobbyConfirmation() {
    const modal = document.getElementById("leave-lobby-modal");
    const title = document.getElementById("leave-lobby-title");
    const description = document.getElementById("leave-lobby-description");
    const localConfirm = document.getElementById("confirm-leave-lobby-btn");
    const returnToRoom = document.getElementById("return-to-online-room-btn");
    const leaveOnline = document.getElementById("leave-online-match-btn");
    const cancel = document.getElementById("cancel-leave-lobby-btn");
    const isOnline = this.onlineMatch;
    const isHost = isOnline && window.onlineClient?.isCurrentHost();

    title.textContent = isOnline
      ? (isHost ? "Online Maçtan Çıkılsın mı?" : "Odadan Ayrılınsın mı?")
      : "Lobiye Dönülsün mü?";
    description.textContent = isOnline
      ? (isHost
        ? "Bekleme odasına dönerek maçtaki tüm oyuncuları bekleme odasına alabilir veya odadan tamamen ayrılabilirsiniz."
        : "Odadan ayrılırsanız devam eden online maçtaki oyunculuğunuz sona erer.")
      : "Devam eden maç sonlandırılacak ve ayarlar ekranına dönülecek.";
    localConfirm.hidden = isOnline;
    returnToRoom.hidden = !isHost;
    leaveOnline.hidden = !isOnline;
    localConfirm.disabled = false;
    returnToRoom.disabled = false;
    leaveOnline.disabled = false;
    cancel.disabled = false;
    modal.classList.remove("hidden");
    if (!isOnline) {
      this._pauseTurnTimer();
      this._pauseScheduledTimeouts();
    }
    document.getElementById("cancel-leave-lobby-btn").focus();
  }

  _closeLobbyConfirmation() {
    const modal = document.getElementById("leave-lobby-modal");
    if (modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    if (!this.onlineMatch) {
      this._resumeScheduledTimeouts();
      this._resumeTurnTimer();
    }
    document.getElementById("open-lobby-confirmation-btn").focus();
  }

  _confirmLobbyExit() {
    if (this.onlineMatch) {
      this._leaveOnlineMatch();
      return;
    }
    this.returnToLobby();
  }

  _returnOnlineToRoom() {
    const button = document.getElementById("return-to-online-room-btn");
    button.disabled = true;
    window.onlineClient?.returnToRoomFromMatch(message => {
      button.disabled = false;
      this._showToast(message);
    });
  }

  _leaveOnlineMatch() {
    document.getElementById("leave-lobby-modal").classList.add("hidden");
    this.returnToLobby();
    window.onlineClient?.leaveRoomFromMatch();
  }

  returnToLobby() {
    this._clearAllTimers();
    this.onlineMatch = false;
    this.onlineRoom = null;
    this.onlineSeed = null;
    this.onlineRandom = null;
    this.onlineActionPending = false;
    this.onlinePaused = false;
    this.onlinePauseInfo = null;
    this.onlinePauseTimerWasArmed = false;
    this.onlinePauseWasInputLocked = true;
    this.isApplyingOnlineAction = false;
    this.isReplaying = false;
    this.onlineLastSeq = 0;
    const lobbyButton = document.getElementById("open-lobby-confirmation-btn");
    lobbyButton.querySelector("span").textContent = "Lobi";
    lobbyButton.setAttribute("aria-label", "Lobiye dön");
    document.getElementById("pause-online-match-btn").hidden = true;
    document.getElementById("online-pause-overlay").classList.add("hidden");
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
    document.getElementById("online-turn-status").hidden = true;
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
    const gameScreen = document.getElementById("game-screen");
    gameScreen.classList.remove("is-numeric-stage", "is-my-turn", "is-waiting-turn");
    gameScreen.style.removeProperty("--active-player-color");
    document.getElementById("active-player-banner").classList.remove("is-my-turn", "is-waiting-turn");
    document.getElementById("play-action-dock").classList.remove("has-selection");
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
    this.onlineMatch = false;
    this.onlineRoom = null;
    this.onlineSeed = null;
    this.onlineRandom = null;
    this.onlineActionPending = false;
    this.onlinePaused = false;
    this.onlinePauseInfo = null;
    this.onlinePauseTimerWasArmed = false;
    this.onlinePauseWasInputLocked = true;
    this.isApplyingOnlineAction = false;
    this.isReplaying = false;
    this.onlineLastSeq = 0;
    const lobbyButton = document.getElementById("open-lobby-confirmation-btn");
    lobbyButton.querySelector("span").textContent = "Lobi";
    lobbyButton.setAttribute("aria-label", "Lobiye dön");
    document.getElementById("pause-online-match-btn").hidden = true;
    document.getElementById("online-pause-overlay").classList.add("hidden");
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

  startOnlineMatch(match) {
    if (
      !match ||
      !Array.isArray(match.players) ||
      match.players.length < 2 ||
      !Number.isInteger(match.matchSeed)
    ) {
      console.error("Online maç başlangıç bilgileri geçersiz.");
      return false;
    }

    if (
      this.onlineMatch ||
      this.players.length > 0 ||
      !document.getElementById("lobby-screen").classList.contains("active")
    ) {
      this.returnToLobby();
    } else {
      this._clearAllTimers();
    }
    this.onlineMatch = true;
    this.onlineRoom = match.room || window.onlineClient?.room || null;
    this.onlineSeed = match.matchSeed >>> 0;
    this.onlineRandom = createSeededRandom(this.onlineSeed);
    this.onlineActionPending = false;
    this.onlinePaused = false;
    this.onlinePauseInfo = null;
    this.onlinePauseTimerWasArmed = false;
    this.onlinePauseWasInputLocked = true;
    this.isApplyingOnlineAction = false;
    this.isReplaying = true;
    this.onlineLastSeq = 0;
    const lobbyButton = document.getElementById("open-lobby-confirmation-btn");
    lobbyButton.querySelector("span").textContent = "Çıkış";
    lobbyButton.setAttribute("aria-label", "Online maçtan çık");
    document.getElementById("pause-online-match-btn").hidden = false;
    document.getElementById("online-pause-overlay").classList.add("hidden");

    const settings = match.settings;
    this.mode = settings.mode;
    this.turnDurationSeconds = settings.turnDurationSeconds;
    this.startingDifficulty = settings.startingDifficulty;
    this.colorProgression = settings.colorProgression;
    const requestedRounds = settings.rounds === "all" ? null : Number(settings.rounds);
    this.players = match.players.map(player => ({
      id: player.id,
      name: player.name,
      isBot: false,
      color: player.color.hex,
      score: 0,
      tokensInHand: 3,
      lastRoundGain: 0
    }));
    assignPlayerInitials(this.players);
    this.mapEngine.loadMap(window.GAME_MAPS[this.mode]);

    const rawQuestions = this._getQuestionCardsForMode(this.mode);
    this.deck = this._buildDifficultyDeck(rawQuestions, requestedRounds);
    if (this.deck.length === 0) {
      this.isReplaying = false;
      this.returnToLobby();
      console.error(`"${this.mode}" modu için online maç soru destesi oluşturulamadı.`);
      return false;
    }
    this.totalRounds = requestedRounds === null ? this.deck.length : requestedRounds;
    this.currentRound = 0;
    this.roundStartPlayerIndex = 0;
    this.showScreen("game-screen");
    this._advanceRound();

    const actionLog = Array.isArray(match.actionLog) ? match.actionLog : [];
    for (const entry of actionLog) {
      if (!this.applyOnlineAction(entry)) {
        this.isReplaying = false;
        console.error("Online maç geçmişi bu cihazda uygulanamadı.", entry);
        return false;
      }
      this.onlineLastSeq = entry.seq;
    }

    this.isReplaying = false;
    this._updateHUD();
    if (!this.roundResolved && !this.gameEnded) {
      this.isInputLocked = !this._isLocalOnlinePlayerTurn();
      this._updateHUD();
      const active = this.players[this.activePlayerIndex];
      if (active && !active.isBot) this._startTurnTimer();
    }
    const pauseState = match.room;
    if (pauseState?.paused) {
      this.handleOnlineMatchPaused({
        pausedBy: pauseState.pausedBy,
        pausedByName: pauseState.pausedByName,
        remainingSec: pauseState.pausedRemainingSec
      });
    }
    return true;
  }

  updateOnlineRoom(room) {
    if (!this.onlineMatch || !room || room.code !== this.onlineRoom?.code) return;
    this.onlineRoom = room;
    if (room.paused && !this.onlinePaused) {
      this.handleOnlineMatchPaused({
        pausedBy: room.pausedBy,
        pausedByName: room.pausedByName,
        remainingSec: room.pausedRemainingSec
      });
    }
    if (room.paused) this._updateOnlinePauseOverlay();
    this._updateOnlineTurnStatus();
    this._updateOnlineRoundControls();
  }

  _requestOnlinePause() {
    if (!this.onlineMatch || this.onlinePaused) return;
    const button = document.getElementById("pause-online-match-btn");
    button.disabled = true;
    window.onlineClient?.pauseMatch(this._getOnlineRemainingSeconds(), message => {
      button.disabled = false;
      this._showToast(message);
    });
  }

  _requestOnlineResume() {
    if (!this.onlineMatch || !this.onlinePaused) return;
    const button = document.getElementById("resume-online-match-btn");
    button.disabled = true;
    window.onlineClient?.resumeMatch(message => {
      button.disabled = false;
      this._showToast(message);
    });
  }

  _getOnlineRemainingSeconds() {
    if (this.turnTimerArmed) {
      const remainingMs = this.turnTimerInterval === null
        ? this.turnTimerRemainingMs
        : Math.max(0, this.turnTimerDeadline - performance.now());
      return Math.ceil(remainingMs / 1000);
    }
    const active = this.players[this.activePlayerIndex];
    if (
      this.turnDurationSeconds > 0 &&
      active &&
      !active.isBot &&
      !this.roundResolved &&
      document.getElementById("game-screen").classList.contains("active")
    ) return this.turnDurationSeconds;
    return null;
  }

  handleOnlineMatchPaused(payload) {
    if (!this.onlineMatch || !payload) return;
    if (!this.onlinePaused) {
      this.onlinePauseTimerWasArmed = this.turnTimerArmed;
      this.onlinePauseWasInputLocked = this.isInputLocked;
      this.onlinePaused = true;
      this.onlinePauseInfo = {
        pausedBy: payload.pausedBy || null,
        pausedByName: payload.pausedByName || "Bir oyuncu",
        remainingSec: Number.isFinite(payload.remainingSec)
          ? Math.max(0, payload.remainingSec)
          : null
      };
      this._pauseScheduledTimeouts();
      this._pauseTurnTimer(
        Number.isFinite(payload.remainingSec) ? Math.max(0, payload.remainingSec) * 1000 : null,
        true
      );
    }

    this.isInputLocked = true;
    this._hideTurnSpotlight();
    this._updateOnlinePauseOverlay();
    this._updateHUD();
  }

  handleOnlineMatchResumed(payload) {
    if (!this.onlineMatch) return;
    const remainingSec = Number.isFinite(payload?.remainingSec)
      ? Math.max(0, payload.remainingSec)
      : this.onlinePauseInfo?.remainingSec;
    const resumeTimer = this.onlinePauseTimerWasArmed;
    this.onlinePaused = false;
    this.onlinePauseInfo = null;
    document.getElementById("online-pause-overlay").classList.add("hidden");
    document.getElementById("resume-online-match-btn").disabled = false;
    const pauseButton = document.getElementById("pause-online-match-btn");
    pauseButton.hidden = false;
    pauseButton.disabled = false;
    const leaveModal = document.getElementById("leave-lobby-modal");
    if (leaveModal.classList.contains("hidden")) pauseButton.focus();
    else document.getElementById("cancel-leave-lobby-btn").focus();
    this.isInputLocked = this.onlinePauseWasInputLocked;
    this._resumeScheduledTimeouts();

    if (resumeTimer) {
      if (Number.isFinite(remainingSec)) {
        this.turnTimerRemainingMs = remainingSec * 1000;
        this.turnTimerLastSecond = null;
      }
      this._resumeTurnTimer();
    }
    this.onlinePauseTimerWasArmed = false;
    this._updateHUD();
  }

  _updateOnlinePauseOverlay() {
    const overlay = document.getElementById("online-pause-overlay");
    const message = document.getElementById("online-pause-message");
    const resumeButton = document.getElementById("resume-online-match-btn");
    const waiting = document.getElementById("online-pause-waiting");
    const pauseButton = document.getElementById("pause-online-match-btn");
    if (!this.onlineMatch || !this.onlinePaused || !this.onlinePauseInfo) {
      overlay.classList.add("hidden");
      pauseButton.hidden = !this.onlineMatch;
      return;
    }

    const canResume = this.onlinePauseInfo.pausedBy === window.onlineClient?.playerId ||
      window.onlineClient?.isCurrentHost();
    const wasHidden = overlay.classList.contains("hidden");
    overlay.classList.remove("hidden");
    message.textContent = `${this.onlinePauseInfo.pausedByName} oyunu duraklattı.`;
    resumeButton.hidden = !canResume;
    resumeButton.disabled = false;
    waiting.hidden = canResume;
    pauseButton.hidden = true;
    if (wasHidden) {
      (canResume ? resumeButton : document.getElementById("online-pause-title")).focus();
    }
  }

  handleOnlinePlayerLeft(payload) {
    if (!this.onlineMatch || !payload || !payload.name) return;
    if (!this.isReplaying) this._showToast(`${payload.name} maçtan ayrıldı.`);
    this._updateOnlineTurnStatus();
  }

  _isLocalOnlinePlayerTurn() {
    if (!this.onlineMatch) return true;
    const active = this.players[this.activePlayerIndex];
    return Boolean(active && active.id === window.onlineClient?.playerId);
  }

  _submitOnlineAction(action) {
    if (!this.onlineMatch || this.onlinePaused || this.onlineActionPending) return;
    this.onlineActionPending = true;
    this.isInputLocked = true;
    this._updateHUD();
    window.onlineClient?.sendGameAction(action, message => {
      this.onlineActionPending = false;
      this.isInputLocked = !this._isLocalOnlinePlayerTurn();
      this._updateHUD();
      this._showToast(message);
    });
  }

  applyOnlineAction(entry) {
    if (!this.onlineMatch) return true;
    if (!entry || !Number.isInteger(entry.seq) || !entry.action) return false;

    const action = entry.action;
    const activePlayer = this.players[this.activePlayerIndex];
    this.isApplyingOnlineAction = true;
    this.onlineActionPending = false;
    try {
      if (action.type === "place_region") {
        if (!activePlayer || activePlayer.id !== entry.playerId) return false;
        const region = this.mapEngine.regionsById[action.regionId];
        if (!region || this.mapPlacements.some(placement => placement.regionId === action.regionId)) return false;
        this.pendingMove = {
          type: "map",
          regionId: action.regionId,
          label: `Bölge: ${region.name}`
        };
        this.confirmPendingMove();
      } else if (action.type === "place_numeric") {
        if (!activePlayer || activePlayer.id !== entry.playerId) return false;
        const bar = this.currentCard?.bars[action.barIndex];
        if (!bar || !bar.ranges[action.rangeIndex]) return false;
        if (this.barPlacements[action.barIndex].some(placement => placement.rangeIndex === action.rangeIndex)) return false;
        this.pendingMove = {
          type: "bar",
          barIndex: action.barIndex,
          rangeIndex: action.rangeIndex,
          label: `${bar.label}: ${formatRulerValue(bar, bar.ranges[action.rangeIndex], this.currentCard.title)}`
        };
        this.confirmPendingMove();
      } else if (action.type === "pass") {
        this.passCurrentStage(
          action.reason === "timeout"
            ? "Süre doldu! Pas geçildi."
            : action.reason === "player_left"
              ? "Oyuncu ayrıldığı için pas geçildi."
              : null,
          true
        );
      } else if (action.type === "next_round") {
        if (!this.roundResolved && this.stageIndex === 2 && this.stageTurnQueue.length === 0) {
          this.resolveRound();
        }
        this._advanceRound();
      } else if (action.type !== "return_to_room") {
        return false;
      }
      return true;
    } finally {
      this.isApplyingOnlineAction = false;
      this._updateHUD();
    }
  }

  _updateOnlineTurnStatus() {
    const status = document.getElementById("online-turn-status");
    if (!this.onlineMatch || this.players.length === 0) {
      status.hidden = true;
      return;
    }

    status.hidden = false;
    if (this.onlinePaused && this.onlinePauseInfo) {
      status.dataset.state = "waiting";
      status.textContent = `${this.onlinePauseInfo.pausedByName} oyunu duraklattı.`;
      return;
    }
    if (this.roundResolved || this.gameEnded) {
      const isHost = window.onlineClient?.isCurrentHost();
      status.dataset.state = isHost ? "your-turn" : "waiting";
      status.textContent = isHost
        ? "Tur tamamlandı — sonraki turu sen başlatabilirsin."
        : "Tur tamamlandı — Host sonraki turu başlatıyor...";
      return;
    }

    const active = this.players[this.activePlayerIndex];
    const roomPlayer = this.onlineRoom?.players.find(player => player.id === active?.id);
    if (roomPlayer && !roomPlayer.connected) {
      status.dataset.state = "disconnected";
      status.textContent = this.turnDurationSeconds > 0
        ? `Sıra: ${active.name} — bağlantı bekleniyor; Host süre dolunca pas geçecek.`
        : `Sıra: ${active.name} — bağlantı bekleniyor; 60 saniye sonra otomatik pas geçilecek.`;
    } else if (this.onlineActionPending) {
      status.dataset.state = "waiting";
      status.textContent = "Hamle sunucuya gönderiliyor...";
    } else if (this.isInputLocked) {
      status.dataset.state = "waiting";
      status.textContent = `Sıra: ${active.name} — hamle hazırlığı...`;
    } else if (this._isLocalOnlinePlayerTurn()) {
      status.dataset.state = "your-turn";
      status.textContent = "Senin sıran! Haritada veya cetvelde seçim yap.";
    } else {
      status.dataset.state = "waiting";
      status.textContent = `Sıra: ${active.name} — hamle bekleniyor...`;
    }
  }

  _updateOnlineRoundControls() {
    if (!this.onlineMatch) return;
    const isHost = window.onlineClient?.isCurrentHost() || false;
    const finalRound = this.currentRound >= this.totalRounds;
    const nextLabel = finalRound ? "Final Sıralamasını Gör" : "Sonraki Tura Geç";
    const waitingLabel = "Host sonraki turu başlatıyor...";
    const nextButton = document.getElementById("next-round-btn");
    const reviewButton = document.getElementById("review-next-round-btn");
    [nextButton, reviewButton].forEach(button => {
      button.textContent = isHost ? nextLabel : waitingLabel;
      button.disabled = !isHost || this.onlineActionPending || this.onlinePaused;
    });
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
    if (this.onlineMatch && !this.isApplyingOnlineAction && !this.isReplaying) {
      if (this.onlinePaused || !this.roundResolved || !window.onlineClient?.isCurrentHost()) return;
      this._submitOnlineAction({ type: "next_round" });
      return;
    }

    this._advanceRound();
  }

  _advanceRound() {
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
    this._updateOnlineRoundControls();
  }

  startStage(stageIdx) {
    this._stopTurnTimer();
    this.turnTimerExpired = false;
    if (stageIdx > 0 && !this.isReplaying) window.SoundFX.stageChange();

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
    const gameScreen = document.getElementById("game-screen");
    const questionBanner = document.querySelector(".question-banner");
    const badgeEl = document.getElementById("active-stage-badge");
    const qTextEl = document.getElementById("active-question-text");
    const isNumericStage = !this.roundResolved && this.stageIndex > 0;
    questionBanner.classList.toggle("is-numeric-card", isNumericStage);
    gameScreen.classList.toggle("is-numeric-stage", isNumericStage);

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
      qTextEl.textContent = `${bar.label} (${bar.unit}) nedir? Doğru değeri tahmin edin.`;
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
        const displayLabel = formatRulerValue(bar, rangeLabel, this.currentCard.title);
        cell.type = "button";
        cell.className = "bar-cell";
        cell.disabled = showAllForReview;
        cell.setAttribute("aria-label", `${displayLabel}, ${bar.label}`);

        const existing = this.barPlacements[barIdx].find(x => x.rangeIndex === rangeIdx);
        if (existing) {
          const pl = this.players.find(p => p.id === existing.playerId);
          cell.classList.add("is-occupied");
          cell.innerHTML = `
            <span class="range-text">${escapeHTML(displayLabel)}</span>
            <span class="bar-token" style="--token-color:${pl.color}">${escapeHTML(pl.initials)}</span>
          `;
        } else {
          cell.innerHTML = `<span class="range-text">${escapeHTML(displayLabel)}</span>`;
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
            label: `${bar.label}: ${displayLabel}`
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
    if (this.onlinePaused || this.roundResolved || this.isInputLocked || this.stageIndex !== 0) return;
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
    if (
      !this.pendingMove ||
      this.roundResolved ||
      (this.isInputLocked && !this.isApplyingOnlineAction)
    ) return;
    const player = this.players[this.activePlayerIndex];
    if (player.tokensInHand <= 0) return;

    if (this.onlineMatch && !this.isApplyingOnlineAction) {
      if (!this._isLocalOnlinePlayerTurn()) return;
      const action = this.pendingMove.type === "map"
        ? { type: "place_region", regionId: this.pendingMove.regionId }
        : {
          type: "place_numeric",
          barIndex: this.pendingMove.barIndex,
          rangeIndex: this.pendingMove.rangeIndex
        };
      this._submitOnlineAction(action);
      return;
    }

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

    if (!this.isReplaying) window.SoundFX.placeToken();
    player.tokensInHand -= 1;
    this.actedInCurrentStage.add(player.id);
    this.pendingMove = null;

    this._nextTurnInStage();
  }

  passCurrentStage(reason = null, internal = false) {
    if (
      this.roundResolved ||
      (this.isInputLocked && !internal && !this.isApplyingOnlineAction)
    ) return;

    if (this.onlineMatch && !this.isApplyingOnlineAction && !internal) {
      if (!this._isLocalOnlinePlayerTurn()) return;
      this._submitOnlineAction({ type: "pass" });
      return;
    }

    this._stopTurnTimer();
    if (!this.isReplaying) window.SoundFX.pass();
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
        if (this.isReplaying) {
          this.startStage(nextStage);
        } else {
          this._scheduleTimeout(() => {
            if (!this.roundResolved) this.startStage(nextStage);
          }, 700);
        }
      } else {
        if (this.isReplaying) this.resolveRound();
        else this._scheduleTimeout(() => this.resolveRound(), 550);
      }
      return;
    }

    this.activePlayerIndex = this.stageTurnQueue.shift();
    const player = this.players[this.activePlayerIndex];
    this.stageTurnOrdinal += 1;
    this.isInputLocked = true;
    if (!this.isReplaying) this._showTurnSpotlight(player, this.stageTurnOrdinal === 1);

    // Oyuncunun elinde pul kalmadıysa bu aşamayı otomatik pas geç
    if (player.tokensInHand <= 0) {
      this._stopTurnTimer();
      window.SoundFX.pass();
      this.actedInCurrentStage.add(player.id);
      this._showToast(`${player.name} elinde pul kalmadığı için pas geçildi.`);
      this._updateHUD();
      if (this.isReplaying) this._nextTurnInStage();
      else this._scheduleTimeout(() => this._nextTurnInStage(), 550);
      return;
    }

    this._updateHUD();
    if (this.isReplaying) return;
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
        this.isInputLocked = !this._isLocalOnlinePlayerTurn();
        this._hideTurnSpotlight();
        this._updateHUD();
        this._startTurnTimer();
      }, 1200);
    } else {
      this.isInputLocked = !this._isLocalOnlinePlayerTurn();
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
        if (this._random() < 0.68) {
          const freeSmart = smartPool.filter(id => !this.mapPlacements.some(p => p.regionId === id));
          if (freeSmart.length > 0) {
            chosenId = freeSmart[Math.floor(this._random() * freeSmart.length)];
          }
        }
        if (!chosenId) {
          const freeAll = allIds.filter(id => !this.mapPlacements.some(p => p.regionId === id));
          if (freeAll.length > 0) {
            chosenId = freeAll[Math.floor(this._random() * freeAll.length)];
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

        if (this._random() < 0.72) {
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
            chosenRange = free[Math.floor(this._random() * free.length)];
          }
        }

        if (chosenRange !== null) {
          this.barPlacements[barIdx].push({ rangeIndex: chosenRange, playerId: player.id });
          player.tokensInHand -= 1;
          this.actedInCurrentStage.add(player.id);
          window.SoundFX.placeToken();
          this._renderBars(false);
          this._showToast(`${player.name}: ${formatRulerValue(bar, bar.ranges[chosenRange], this.currentCard.title)}`);
          this._nextTurnInStage();
          return;
        }
      }

      this.passCurrentStage(null, true);
    }, 650);
  }

  _showTurnSpotlight(player, isFirstTurn) {
    const spotlight = document.getElementById("turn-spotlight");
    const isOnlineLocalTurn = this.onlineMatch && this._isLocalOnlinePlayerTurn();
    const isYourTurn = !player.isBot && (!this.onlineMatch || isOnlineLocalTurn);
    const eyebrow = isOnlineLocalTurn
      ? "SENİN SIRAN!"
      : player.isBot
        ? `SORU ${this.stageIndex + 1}/3 • BOT HAMLESİ`
        : isFirstTurn
          ? `SORU ${this.stageIndex + 1}/3 • İLK CEVAP`
          : `SORU ${this.stageIndex + 1}/3 • SIRA DEĞİŞTİ`;
    const message = player.isBot
      ? "Akıllı bot düşünüyor…"
      : this.onlineMatch && !isOnlineLocalTurn
        ? "Hamle bekleniyor..."
        : this.stageIndex === 0
          ? "Haritadan bölge seç veya pas geç!"
          : "Cetvelden bir değer seç veya pas geç!";

    spotlight.style.setProperty("--spotlight-color", player.color);
    spotlight.classList.toggle("is-your-turn", isYourTurn);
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
    }, player.isBot ? 900 : 1200);
  }

  _hideTurnSpotlight() {
    this.spotlightSequence += 1;
    const spotlight = document.getElementById("turn-spotlight");
    spotlight.classList.remove("is-visible");
    spotlight.classList.add("hidden");
  }

  _syncInteractionLocks() {
    const active = this.players[this.activePlayerIndex];
    const unavailable = this.onlinePaused || this.isInputLocked || this.roundResolved || !active || active.isBot;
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

    if (!this.isReplaying) window.SoundFX.roundReveal(roundSummary.some(s => s.gained > 0));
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
    this._updateOnlineRoundControls();
  }

  _showRoundSummaryModal(summary, correctIds) {
    const correctNames = correctIds
      .map(id => this.mapEngine.regionsById[id]?.name || id)
      .join(", ");

    const answersHtml = `
      <div class="answer-box">
        <div><strong>1. Bölge Cevabı:</strong> <span class="badge-green">${correctNames}</span></div>
        ${this.currentCard.bars.map((b, i) => {
          const answer = formatRulerValue(b, b.ranges[b.answerIndex], this.currentCard.title);
          const exactAnswer = b.exactAnswer
            ? `<small>Asıl bilgi: ${escapeHTML(formatExactAnswer(b, b.exactAnswer, this.currentCard.title))}</small>`
            : "";
          return `
            <div><strong>${i + 2}. ${escapeHTML(b.label)}:</strong> <span class="badge-green">${escapeHTML(answer)}</span> ${exactAnswer}</div>
          `;
        }).join("")}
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
    this._updateOnlineRoundControls();
  }

  endGame() {
    if (this.gameEnded) return;
    this.gameEnded = true;
    this._clearAllTimers();
    if (!this.isReplaying) window.SoundFX.victory();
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
    const gameScreen = document.getElementById("game-screen");
    const active = this.players[this.activePlayerIndex];
    const banner = document.getElementById("active-player-banner");
    const isMyTurn = !this.roundResolved && Boolean(active) &&
      (this.onlineMatch ? this._isLocalOnlinePlayerTurn() : !active.isBot);
    const isWaitingTurn = !this.roundResolved && Boolean(active) && !isMyTurn;

    if (!this.roundResolved && active) {
      gameScreen.style.setProperty("--active-player-color", active.color);
    } else {
      gameScreen.style.removeProperty("--active-player-color");
    }
    gameScreen.classList.toggle("is-my-turn", isMyTurn);
    gameScreen.classList.toggle("is-waiting-turn", isWaitingTurn);
    banner.classList.toggle("is-my-turn", isMyTurn);
    banner.classList.toggle("is-waiting-turn", isWaitingTurn);

    if (this.roundResolved || !active) {
      banner.innerHTML = `<span><strong>Tur Değerlendirildi</strong></span>`;
    } else if (this.onlineMatch && isMyTurn) {
      banner.innerHTML = `
        <span class="color-dot active-player-dot" style="background:${active.color}"></span>
        <span class="turn-state-pill is-your-turn">SENİN SIRAN!</span>
        <strong class="active-player-name" title="${escapeHTML(active.name)}">${escapeHTML(active.name)}</strong>
        <span class="token-pill"><strong>${active.tokensInHand}</strong> pul</span>
      `;
    } else if (this.onlineMatch) {
      banner.innerHTML = `
        <span class="color-dot active-player-dot" style="background:${active.color}"></span>
        <span class="turn-state-pill is-waiting">Sıra:</span>
        <strong class="active-player-name" title="${escapeHTML(active.name)}">${escapeHTML(active.name)}</strong>
        <span class="turn-wait-tag">(Bekleniyor...)</span>
        <span class="token-pill"><strong>${active.tokensInHand}</strong> pul</span>
      `;
    } else {
      banner.innerHTML = `
        <span class="color-dot active-player-dot" style="background:${active.color}"></span>
        <span class="turn-state-pill">SIRA:</span>
        <strong class="active-player-name" title="${escapeHTML(active.name)}">${escapeHTML(active.name)}</strong>
        <span class="token-pill"><strong>${active.tokensInHand}</strong> pul</span>
      `;
    }

    const scoreboard = document.getElementById("mini-scoreboard");
    const rankedPlayers = [...this.players].sort((a, b) =>
      b.score - a.score || this.players.indexOf(a) - this.players.indexOf(b)
    );
    scoreboard.innerHTML = `
      <span class="scoreboard-heading">PUAN SIRALAMASI</span>
      ${rankedPlayers.map((p, rank) => `
      <div class="mini-score-chip ${p.id === active?.id && !this.roundResolved ? "is-active" : ""} ${this.actedInCurrentStage.has(p.id) && !this.roundResolved ? "is-done" : ""}" style="--chip-color:${p.color}">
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
    this._updateOnlineTurnStatus();
    this._updateOnlineRoundControls();
  }

  _updateSoundButton() {
    const button = document.getElementById("toggle-sound-btn");
    const muted = window.SoundFX.muted;
    button.textContent = muted ? "Ses Kapalı" : "Ses Açık";
    button.setAttribute("aria-pressed", String(!muted));
    button.setAttribute("aria-label", muted ? "Ses efektlerini aç" : "Ses efektlerini kapat");
  }

  _animateStageReveal() {
    if (this.isReplaying) return;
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
      !this.onlinePaused &&
      !this.roundResolved &&
      document.getElementById("game-screen").classList.contains("active") &&
      (this.onlineMatch || (
        document.getElementById("rules-modal").classList.contains("hidden") &&
        document.getElementById("leave-lobby-modal").classList.contains("hidden")
      ));
  }

  _startTurnTimer(remainingMs = null) {
    if (this.onlinePaused) {
      this._pauseTurnTimer(null, true);
      return;
    }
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
    this.turnTimerRemainingMs = Number.isFinite(remainingMs)
      ? Math.max(0, remainingMs)
      : this.turnDurationSeconds * 1000;
    this.turnTimerLastSecond = Math.ceil(this.turnTimerRemainingMs / 1000);
    if (
      (this.onlineMatch || (
        document.getElementById("rules-modal").classList.contains("hidden") &&
        document.getElementById("leave-lobby-modal").classList.contains("hidden")
      ))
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

  _pauseTurnTimer(remainingMs = null, suppressExpiry = false) {
    const hasOverride = Number.isFinite(remainingMs) && remainingMs >= 0;
    if (this.turnTimerInterval !== null) {
      if (!hasOverride) {
        this.turnTimerRemainingMs = Math.max(0, this.turnTimerDeadline - performance.now());
      }
      window.clearInterval(this.turnTimerInterval);
      this.turnTimerInterval = null;
    } else if (!this.turnTimerArmed && !hasOverride) {
      return;
    }
    if (hasOverride) this.turnTimerRemainingMs = remainingMs;
    this.turnTimerDeadline = 0;
    if (this.turnTimerRemainingMs <= 0 && !suppressExpiry) {
      this._expireTurn();
      return;
    }
    if (this.turnTimerArmed || hasOverride) {
      this._updateTurnTimerDisplay(this.turnTimerRemainingMs);
    }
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
    const cardBar = document.getElementById("card-timer-bar");
    const cardBarFill = document.getElementById("card-timer-bar-fill");
    const questionCard = document.getElementById("active-question-card");
    timer.classList.add("hidden");
    timer.classList.remove("is-warning", "is-danger", "is-timer-warning", "is-timer-critical");
    document.getElementById("turn-timer-progress").style.transform = "scaleX(0)";
    if (cardBar) {
      cardBar.classList.add("hidden");
      cardBar.classList.remove("is-timer-warning", "is-timer-critical");
    }
    if (cardBarFill) cardBarFill.style.transform = "scaleX(0)";
    if (questionCard) questionCard.classList.remove("is-timer-warning", "is-timer-critical");
  }

  _updateTurnTimerDisplay(remainingMs) {
    const timer = document.getElementById("turn-timer");
    const cardBar = document.getElementById("card-timer-bar");
    const cardBarFill = document.getElementById("card-timer-bar-fill");
    const questionCard = document.getElementById("active-question-card");
    const seconds = Math.max(0, Math.ceil(remainingMs / 1000));
    const progress = Math.max(0, Math.min(1, remainingMs / (this.turnDurationSeconds * 1000)));
    const isWarning = seconds <= 5 && seconds > 3;
    const isCritical = seconds <= 3;

    timer.classList.remove("hidden");
    timer.classList.toggle("is-warning", isWarning);
    timer.classList.toggle("is-danger", isCritical);
    timer.classList.toggle("is-timer-warning", isWarning);
    timer.classList.toggle("is-timer-critical", isCritical);
    document.getElementById("turn-timer-value").textContent = String(seconds);
    document.getElementById("turn-timer-progress").style.transform = `scaleX(${progress})`;

    if (cardBar) {
      cardBar.classList.remove("hidden");
      cardBar.classList.toggle("is-timer-warning", isWarning);
      cardBar.classList.toggle("is-timer-critical", isCritical);
    }
    if (cardBarFill) cardBarFill.style.transform = `scaleX(${progress})`;
    if (questionCard) {
      questionCard.classList.toggle("is-timer-warning", isWarning);
      questionCard.classList.toggle("is-timer-critical", isCritical);
    }

    if (seconds !== this.turnTimerLastSecond) {
      if (seconds > 0 && seconds <= 5) window.SoundFX.tickWarning();
      this.turnTimerLastSecond = seconds;
    }
  }

  _expireTurn() {
    if (this.onlinePaused || this.turnTimerExpired || this.roundResolved) return;
    const player = this.players[this.activePlayerIndex];
    if (!player || player.isBot) {
      this._stopTurnTimer();
      return;
    }

    this.turnTimerExpired = true;
    this._stopTurnTimer();
    if (this.onlineMatch) {
      const localPlayerId = window.onlineClient?.playerId;
      const roomPlayer = this.onlineRoom?.players.find(candidate => candidate.id === player.id);
      const isTurnOwner = player.id === localPlayerId;
      const isHostProxy = !roomPlayer?.connected &&
        window.onlineClient?.isCurrentHost();
      if (isTurnOwner || isHostProxy) {
        this._submitOnlineAction({ type: "pass", reason: "timeout" });
      }
      return;
    }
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
    if (timeout.id !== null) {
      window.clearTimeout(timeout.id);
      timeout.id = null;
    }
    if (this.scheduledTimeoutsPaused) return;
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
    const playDock = document.getElementById("play-action-dock");
    const previewLabel = document.getElementById("pending-selection-label");
    const confirmBtn = document.getElementById("confirm-move-btn");
    const passBtn = document.getElementById("pass-turn-btn");

    this._syncInteractionLocks();
    playDock.classList.toggle("has-selection", Boolean(this.pendingMove && !this.roundResolved));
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
      previewLabel.textContent = this.onlineMatch && !this._isLocalOnlinePlayerTurn()
        ? `Sıra: ${active.name} — hamle bekleniyor...`
        : "Sıra geçişi — kısa süre bekleyin";
      confirmBtn.disabled = true;
      passBtn.disabled = true;
      return;
    }

    passBtn.disabled = false;
    if (this.pendingMove) {
      previewLabel.innerHTML = `Seçilen: <strong>${escapeHTML(this.pendingMove.label)}</strong>`;
      confirmBtn.disabled = false;
    } else {
      previewLabel.textContent =
        this.stageIndex === 0
          ? "Haritadan bir il, göl veya deniz seçin (ya da Pas Geçin)"
          : "Yukarıdaki sayısal cetvelden bir değer seçin (ya da Pas Geçin)";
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
      const j = Math.floor(this._random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  _random() {
    return this.onlineRandom ? this.onlineRandom() : Math.random();
  }
}

window.addEventListener("DOMContentLoaded", () => {
  window.gameApp = new MeridyenGame();
  window.onlineClient?.consumePendingMatch();
});

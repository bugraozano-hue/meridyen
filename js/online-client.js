(() => {
  "use strict";

  const SESSION_STORAGE_KEY = "meridyen_online_session";
  const ROOM_CODE_PATTERN = /^[A-HJ-NP-Z2-9]{4}$/;

  class OnlineLobbyClient {
    constructor() {
      this.socket = null;
      this.room = null;
      this.playerId = null;
      this.playerToken = null;
      this.busy = false;
      this.available = false;
      this.statusTimer = null;
      this.lastActionSeq = 0;
      this.pendingMatch = null;
      this.invitedCode = this._readInviteCode();
      this.pendingSession = this._readSavedSession();
      if (this.invitedCode && this.pendingSession && this.pendingSession.code !== this.invitedCode) {
        this.pendingSession = null;
      }
      this.elements = {};
    }

    init() {
      this.elements = {
        localTab: document.getElementById("local-mode-tab"),
        onlineTab: document.getElementById("online-mode-tab"),
        localPanel: document.getElementById("local-lobby-panel"),
        onlinePanel: document.getElementById("online-lobby-panel"),
        status: document.getElementById("online-status"),
        entryPanel: document.getElementById("online-entry-panel"),
        roomPanel: document.getElementById("online-room-panel"),
        nameInput: document.getElementById("online-player-name"),
        codeInput: document.getElementById("online-room-code-input"),
        createButton: document.getElementById("create-online-room-btn"),
        joinButton: document.getElementById("join-online-room-btn"),
        roomCode: document.getElementById("online-room-code"),
        playerList: document.getElementById("online-player-list"),
        modeSelect: document.getElementById("online-mode-select"),
        roundsSelect: document.getElementById("online-rounds-select"),
        durationSelect: document.getElementById("online-duration-select"),
        difficultySelect: document.getElementById("online-difficulty-select"),
        progressionCheckbox: document.getElementById("online-progression-checkbox"),
        settingsHint: document.getElementById("online-settings-hint"),
        copyButton: document.getElementById("copy-room-link-btn"),
        leaveButton: document.getElementById("leave-online-room-btn"),
        startButton: document.getElementById("start-online-match-btn")
      };

      this._bindUI();
      if (this.invitedCode) {
        this.elements.codeInput.value = this.invitedCode;
        this._showTab("online");
      } else {
        this._showTab("local");
      }

      if (
        typeof io === "undefined" ||
        (window.location.protocol !== "http:" && window.location.protocol !== "https:")
      ) {
        this._setStatus("Sunucuya bağlanılamadı (çevrimdışı mod)", "error");
        this._refreshButtons();
        return;
      }

      this.available = true;
      this.socket = io();
      this._bindSocket();
      this._setStatus("Sunucuya bağlanılıyor...", "info");
      this._refreshButtons();
    }

    _bindUI() {
      this.elements.localTab.addEventListener("click", () => this._showTab("local"));
      this.elements.onlineTab.addEventListener("click", () => this._showTab("online"));
      this.elements.createButton.addEventListener("click", () => this._createRoom());
      this.elements.joinButton.addEventListener("click", () => this._joinRoom());
      this.elements.codeInput.addEventListener("input", () => {
        this.elements.codeInput.value = this.elements.codeInput.value
          .toUpperCase()
          .replace(/[^A-HJ-NP-Z2-9]/g, "")
          .slice(0, 4);
        this._refreshButtons();
      });
      this.elements.nameInput.addEventListener("input", () => this._refreshButtons());
      this.elements.copyButton.addEventListener("click", () => this._copyInviteLink());
      this.elements.leaveButton.addEventListener("click", () => this._leaveRoom());
      this.elements.startButton.addEventListener("click", () => this._requestMatchStart());

      [
        this.elements.modeSelect,
        this.elements.roundsSelect,
        this.elements.durationSelect,
        this.elements.difficultySelect,
        this.elements.progressionCheckbox
      ].forEach(control => {
        control.addEventListener("change", () => this._updateSettings());
      });
    }

    _bindSocket() {
      this.socket.on("connect", () => {
        this._refreshButtons();
        const savedSession = this.pendingSession;
        if (savedSession) {
          this._request("reconnect_room", savedSession, response => {
            this._acceptRoom(response);
            if (response.match) {
              this._handleMatchStarted(response.match);
            } else {
              this._setStatus("Odaya yeniden bağlandınız.", "success");
            }
          });
        } else {
          this._setStatus("Sunucuya bağlandı. Oda kurabilir veya koda katılabilirsiniz.", "success");
        }
      });

      this.socket.on("disconnect", () => {
        this._refreshButtons();
        if (this.room) {
          this._setStatus("Bağlantı kesildi. Oda oturumunuz 60 saniye korunur.", "error");
        } else {
          this._setStatus("Sunucu bağlantısı kesildi.", "error");
        }
      });

      this.socket.on("connect_error", () => {
        this._refreshButtons();
        this._setStatus("Sunucuya bağlanılamadı (çevrimdışı mod)", "error");
      });

      this.socket.on("room_updated", room => {
        if (!this.room || room.code === this.room.code) {
          this.room = room;
          this._renderRoom();
          this._refreshButtons();
          window.gameApp?.updateOnlineRoom(room);
        }
      });

      this.socket.on("room_error", result => {
        if (result && result.error) this._setStatus(result.error, "error");
      });

      this.socket.on("room_closed", () => {
        this._clearSavedSession();
        this._resetRoomView();
        if (window.gameApp?.onlineMatch) window.gameApp.returnToLobby();
        this._setStatus("Oda kapatıldı.", "error");
      });

      this.socket.on("match_started", match => {
        this._handleMatchStarted(match);
      });

      this.socket.on("online_action_broadcast", entry => {
        this._handleActionBroadcast(entry);
      });

      this.socket.on("player_left_match", payload => {
        window.gameApp?.handleOnlinePlayerLeft(payload);
      });

      this.socket.on("match_paused", payload => {
        window.gameApp?.handleOnlineMatchPaused(payload);
      });

      this.socket.on("match_resumed", payload => {
        window.gameApp?.handleOnlineMatchResumed(payload);
      });

      this.socket.on("match_returned_to_room", payload => {
        if (payload && payload.room) this.room = payload.room;
        if (window.gameApp?.onlineMatch) window.gameApp.returnToLobby();
        this._showRoomPanel();
        this._renderRoom();
        this._refreshButtons();
        this._setStatus("Maç sona erdi; bekleme odasındasınız.", "success");
      });
    }

    _showTab(selected) {
      const onlineSelected = selected === "online";
      this.elements.localTab.classList.toggle("is-active", !onlineSelected);
      this.elements.localTab.setAttribute("aria-selected", String(!onlineSelected));
      this.elements.onlineTab.classList.toggle("is-active", onlineSelected);
      this.elements.onlineTab.setAttribute("aria-selected", String(onlineSelected));
      this.elements.localPanel.classList.toggle("hidden", onlineSelected);
      this.elements.onlinePanel.classList.toggle("hidden", !onlineSelected);
      this.elements.onlinePanel.hidden = !onlineSelected;

      if (onlineSelected && !this.available) {
        this._setStatus("Sunucuya bağlanılamadı (çevrimdışı mod)", "error");
      } else if (onlineSelected && this.socket && !this.socket.connected && !this.room) {
        this._setStatus("Sunucuya bağlanılıyor...", "info");
      }
    }

    _readInviteCode() {
      const requestedCode = new URLSearchParams(window.location.search).get("oda");
      if (typeof requestedCode !== "string") return "";
      const code = requestedCode.trim().toUpperCase();
      return ROOM_CODE_PATTERN.test(code) ? code : "";
    }

    _readSavedSession() {
      try {
        const saved = JSON.parse(window.sessionStorage.getItem(SESSION_STORAGE_KEY) || "null");
        if (
          saved &&
          typeof saved.code === "string" &&
          ROOM_CODE_PATTERN.test(saved.code) &&
          typeof saved.playerToken === "string" &&
          saved.playerToken.length >= 32
        ) return saved;
      } catch (error) {
        console.warn("Online oda oturumu okunamadı.", error);
      }
      return null;
    }

    _saveSession(code, playerToken) {
      const session = { code, playerToken };
      try {
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
      } catch (error) {
        console.warn("Online oda oturumu bu sekmede saklanamadı.", error);
        this._setStatus("Oda oturumu bu sekmede saklanamadı; sayfayı yenilerseniz yeniden bağlanamayabilirsiniz.", "error");
      }
      this.pendingSession = session;
    }

    _clearSavedSession() {
      this.pendingSession = null;
      try {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      } catch (error) {
        console.warn("Online oda oturumu temizlenemedi.", error);
      }
    }

    _setStatus(message, type = "info", timeoutMs = 0) {
      if (this.statusTimer !== null) {
        window.clearTimeout(this.statusTimer);
        this.statusTimer = null;
      }
      this.elements.status.textContent = message;
      this.elements.status.dataset.type = type;
      this.elements.status.hidden = !message;
      if (message && timeoutMs > 0) {
        this.statusTimer = window.setTimeout(() => {
          this.elements.status.hidden = true;
          this.statusTimer = null;
        }, timeoutMs);
      }
    }

    _getPlayerName() {
      const name = this.elements.nameInput.value.trim();
      if (!name) {
        this._setStatus("Devam etmek için oyuncu adınızı girin.", "error");
        this.elements.nameInput.focus();
        return "";
      }
      return Array.from(name).slice(0, 16).join("");
    }

    _readSettings() {
      return {
        mode: this.elements.modeSelect.value,
        rounds: this.elements.roundsSelect.value === "all"
          ? "all"
          : Number(this.elements.roundsSelect.value),
        turnDurationSeconds: Number(this.elements.durationSelect.value),
        startingDifficulty: this.elements.difficultySelect.value,
        colorProgression: this.elements.progressionCheckbox.checked
      };
    }

    _createRoom() {
      const name = this._getPlayerName();
      if (!name) return;
      this._request("create_room", { name, settings: this._readSettings() }, response => {
        this._acceptRoom(response);
        this._setStatus("Oda kuruldu.", "success");
      });
    }

    _joinRoom() {
      const name = this._getPlayerName();
      if (!name) return;
      const code = this.elements.codeInput.value.trim().toUpperCase();
      if (!ROOM_CODE_PATTERN.test(code)) {
        this._setStatus("4 karakterli geçerli bir oda kodu girin.", "error");
        this.elements.codeInput.focus();
        return;
      }
      this._request("join_room", { name, code }, response => {
        this._acceptRoom(response);
        this._setStatus("Odaya katıldınız.", "success");
      });
    }

    _request(eventName, payload, onSuccess) {
      if (!this.socket || !this.socket.connected) {
        this._setStatus("Sunucuya bağlanılamadı (çevrimdışı mod)", "error");
        return;
      }
      this.busy = true;
      this._refreshButtons();
      this.socket.timeout(8000).emit(eventName, payload, (timeoutError, response) => {
        this.busy = false;
        this._refreshButtons();
        if (timeoutError) {
          this._setStatus("Sunucudan yanıt alınamadı. Bağlantınızı kontrol edip yeniden deneyin.", "error");
          return;
        }
        if (!response || !response.ok) {
          const errorMessage = response && response.error
            ? response.error
            : "İstek tamamlanamadı.";
          if (eventName === "reconnect_room" && errorMessage.includes("Oturum bulunamadı")) {
            this._clearSavedSession();
            this._resetRoomView();
          }
          this._setStatus(errorMessage, "error");
          return;
        }
        onSuccess(response);
      });
    }

    _acceptRoom(response) {
      this.room = response.room;
      this.playerId = response.playerId;
      this.playerToken = response.playerToken;
      this._showTab("online");
      this._saveSession(this.room.code, this.playerToken);
      this.elements.entryPanel.classList.add("hidden");
      this.elements.entryPanel.hidden = true;
      this.elements.roomPanel.classList.remove("hidden");
      this.elements.roomPanel.hidden = false;
      this._renderRoom();
      this._refreshButtons();
    }

    _renderRoom() {
      if (!this.room) return;
      this.elements.roomCode.textContent = this.room.code;
      this.elements.playerList.replaceChildren();

      this.room.players.forEach(player => {
        const row = document.createElement("li");
        row.className = "online-player-row";
        const dot = document.createElement("span");
        dot.className = "color-dot online-player-color";
        dot.style.backgroundColor = player.color.hex;

        const name = document.createElement("strong");
        name.className = "online-player-name";
        name.textContent = player.name;

        const labels = document.createElement("span");
        labels.className = "online-player-labels";
        if (player.isHost) {
          const host = document.createElement("span");
          host.className = "online-host-badge";
          host.textContent = "Host";
          labels.appendChild(host);
        }

        const state = document.createElement("span");
        state.className = `online-connection-state${player.connected ? " is-connected" : ""}`;
        state.textContent = player.connected ? "Bağlı" : "Bağlantı bekleniyor";

        row.append(dot, name, labels, state);
        this.elements.playerList.appendChild(row);
      });

      const { settings } = this.room;
      this.elements.modeSelect.value = settings.mode;
      this.elements.roundsSelect.value = String(settings.rounds);
      this.elements.durationSelect.value = String(settings.turnDurationSeconds);
      this.elements.difficultySelect.value = settings.startingDifficulty;
      this.elements.progressionCheckbox.checked = settings.colorProgression;

      const isHost = this.playerId === this.room.hostPlayerId;
      [
        this.elements.modeSelect,
        this.elements.roundsSelect,
        this.elements.durationSelect,
        this.elements.difficultySelect,
        this.elements.progressionCheckbox
      ].forEach(control => {
        control.disabled =
          !isHost ||
          this.room.state !== "waiting" ||
          !this.socket ||
          !this.socket.connected ||
          this.busy;
      });
      this.elements.settingsHint.textContent = isHost
        ? "Oda ayarlarını değiştirdiğinizde herkesin ekranı güncellenir."
        : "Oda ayarlarını yalnızca host değiştirebilir.";
      this.elements.startButton.disabled =
        !isHost ||
        !this.socket ||
        !this.socket.connected ||
        this.busy ||
        this.room.state !== "waiting" ||
        this.room.connectedPlayerCount < 2;
    }

    _refreshButtons() {
      const canConnect = Boolean(this.socket && this.socket.connected);
      const hasName = Boolean(this.elements.nameInput && this.elements.nameInput.value.trim());
      const inRoom = Boolean(this.room);
      this.elements.createButton.disabled = !canConnect || !hasName || this.busy || inRoom;
      this.elements.joinButton.disabled =
        !canConnect ||
        !hasName ||
        !ROOM_CODE_PATTERN.test(this.elements.codeInput.value.trim().toUpperCase()) ||
        this.busy ||
        inRoom;
      this.elements.leaveButton.disabled = !inRoom || this.busy;
      this.elements.copyButton.disabled = !inRoom;
      if (this.room) this._renderRoom();
    }

    _updateSettings() {
      if (!this.room || this.playerId !== this.room.hostPlayerId) return;
      this._request("update_room_settings", { settings: this._readSettings() }, response => {
        if (response.room) {
          this.room = response.room;
          this._renderRoom();
        }
        this._setStatus("Oda ayarları güncellendi.", "success");
      });
    }

    _requestMatchStart() {
      this._request("start_online_match", null, () => {});
    }

    _handleMatchStarted(match) {
      if (!match || !Array.isArray(match.actionLog)) return;
      this.room = match.room || this.room;
      this.lastActionSeq = match.actionLog.reduce(
        (latest, entry) => Math.max(latest, Number(entry.seq) || 0),
        0
      );
      this.pendingMatch = match;
      this._renderRoom();
      this._refreshButtons();
      if (window.gameApp) this.consumePendingMatch();
    }

    consumePendingMatch() {
      if (!this.pendingMatch || !window.gameApp) return;
      const match = this.pendingMatch;
      this.pendingMatch = null;
      if (!window.gameApp.startOnlineMatch(match)) {
        this._setStatus("Bu cihazda online maç başlatılamadı.", "error");
      }
    }

    _handleActionBroadcast(entry) {
      if (!entry || !Number.isInteger(entry.seq) || entry.seq <= this.lastActionSeq) return;
      if (entry.seq !== this.lastActionSeq + 1) {
        this._requestMatchResync();
        return;
      }
      const applied = window.gameApp?.applyOnlineAction(entry);
      if (applied === false) {
        this._requestMatchResync();
        return;
      }
      this.lastActionSeq = entry.seq;
    }

    _requestMatchResync() {
      if (!this.socket || !this.socket.connected || !this.pendingSession) return;
      this.socket.timeout(5000).emit("reconnect_room", this.pendingSession, (error, response) => {
        if (error || !response || !response.ok || !response.match) {
          this._setStatus("Maç senkronizasyonu yenilenemedi. Bağlantıyı kontrol edin.", "error");
          return;
        }
        this._acceptRoom(response);
        this._handleMatchStarted(response.match);
      });
    }

    sendGameAction(action, onError = () => {}) {
      if (!this.room || !this.playerToken || !this.socket || !this.socket.connected) {
        onError("Sunucu bağlantısı yok; hamle gönderilemedi.");
        return;
      }
      const actionId = typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      this.socket.timeout(8000).emit("online_action", {
        code: this.room.code,
        token: this.playerToken,
        actionId,
        action
      }, (timeoutError, response) => {
        if (timeoutError) {
          onError("Sunucudan hamle yanıtı alınamadı.");
        } else if (!response || !response.ok) {
          onError(response && response.error ? response.error : "Hamle kabul edilmedi.");
        }
      });
    }

    pauseMatch(remainingSec, onError = () => {}) {
      this._sendMatchControl("pause_match", { remainingSec }, onError);
    }

    resumeMatch(onError = () => {}) {
      this._sendMatchControl("resume_match", {}, onError);
    }

    _sendMatchControl(eventName, payload, onError) {
      if (!this.room || !this.playerToken || !this.socket || !this.socket.connected) {
        onError("Sunucu bağlantısı yok; maç durumu değiştirilemedi.");
        return;
      }
      this.socket.timeout(8000).emit(eventName, {
        code: this.room.code,
        token: this.playerToken,
        ...payload
      }, (timeoutError, response) => {
        if (timeoutError) {
          onError("Sunucudan maç durumu yanıtı alınamadı.");
        } else if (!response || !response.ok) {
          onError(response && response.error ? response.error : "Maç durumu değiştirilemedi.");
        }
      });
    }

    returnToRoomFromMatch(onError) {
      this.sendGameAction({ type: "return_to_room" }, onError);
    }

    leaveRoomFromMatch() {
      this._leaveRoom();
    }

    isCurrentHost() {
      return Boolean(this.room && this.playerId === this.room.hostPlayerId);
    }

    _showRoomPanel() {
      this._showTab("online");
      this.elements.entryPanel.classList.add("hidden");
      this.elements.entryPanel.hidden = true;
      this.elements.roomPanel.classList.remove("hidden");
      this.elements.roomPanel.hidden = false;
    }

    _leaveRoom() {
      if (!this.room) return;
      if (!this.socket || !this.socket.connected) {
        this._clearSavedSession();
        this._resetRoomView();
        this._setStatus("Bağlantı olmadığı için odadan yerel olarak ayrıldınız.", "info");
        return;
      }
      this._request("leave_room", null, () => {
        this._clearSavedSession();
        this._resetRoomView();
        this._setStatus("Odadan ayrıldınız.", "success");
      });
    }

    async _copyInviteLink() {
      if (!this.room) return;
      const inviteUrl = new URL(window.location.href);
      inviteUrl.searchParams.set("oda", this.room.code);
      inviteUrl.hash = "";

      try {
        await navigator.clipboard.writeText(inviteUrl.toString());
        this._setStatus("Davet linki panoya kopyalandı.", "success", 2300);
      } catch (error) {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = inviteUrl.toString();
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        let copied = false;
        try {
          copied = document.execCommand("copy");
        } catch (fallbackError) {
          console.warn("Davet linki panoya kopyalanamadı.", fallbackError);
        }
        temporaryInput.remove();
        this._setStatus(
          copied ? "Davet linki panoya kopyalandı." : `Davet linkini kopyalayın: ${inviteUrl.toString()}`,
          copied ? "success" : "info",
          copied ? 2300 : 0
        );
      }
    }

    _resetRoomView() {
      this.room = null;
      this.playerId = null;
      this.playerToken = null;
      this.elements.entryPanel.classList.remove("hidden");
      this.elements.entryPanel.hidden = false;
      this.elements.roomPanel.classList.add("hidden");
      this.elements.roomPanel.hidden = true;
      this.elements.playerList.replaceChildren();
      this._refreshButtons();
    }
  }

  const onlineClient = new OnlineLobbyClient();
  onlineClient.init();
  window.onlineClient = onlineClient;
})();

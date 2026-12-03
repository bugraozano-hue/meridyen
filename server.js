"use strict";

const crypto = require("node:crypto");
const http = require("node:http");
const path = require("node:path");
const express = require("express");
const { Server } = require("socket.io");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const ROOM_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const ROOM_CODE_LENGTH = 4;
const MAX_PLAYERS = 6;
const DISCONNECT_GRACE_MS = 60_000;
const PLAYER_COLORS = [
  { name: "Kırmızı", hex: "#ef4444" },
  { name: "Mavi", hex: "#38bdf8" },
  { name: "Altın", hex: "#facc15" },
  { name: "Mor", hex: "#c084fc" },
  { name: "Turkuaz", hex: "#2dd4bf" },
  { name: "Turuncu", hex: "#fb923c" }
];
const VALID_MODES = new Set(["turkey", "world"]);
const VALID_ROUNDS = new Set([5, 10, 15, 20, 30, "all"]);
const VALID_TURN_DURATIONS = new Set([0, 15, 20, 30]);
const VALID_DIFFICULTIES = new Set(["green", "yellow", "blue", "red"]);
const SETTING_KEYS = new Set([
  "mode",
  "rounds",
  "turnDurationSeconds",
  "startingDifficulty",
  "colorProgression"
]);
const DEFAULT_SETTINGS = {
  mode: "turkey",
  rounds: 10,
  turnDurationSeconds: 20,
  startingDifficulty: "green",
  colorProgression: true
};

const app = express();
app.disable("x-powered-by");
app.use((request, response, next) => {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.get("/health", (request, response) => {
  response.status(200).type("text/plain").send("ok");
});

function sendRootFile(fileName) {
  const filePath = path.join(ROOT, fileName);
  return (request, response, next) => {
    response.sendFile(filePath, error => {
      if (error) next(error);
    });
  };
}

app.get("/", sendRootFile("index.html"));
for (const fileName of ["index.html", "style.css", "manifest.json", "sw.js"]) {
  app.get(`/${fileName}`, sendRootFile(fileName));
}

for (const directory of ["js", "data", "icons"]) {
  app.use(`/${directory}`, express.static(path.join(ROOT, directory), {
    dotfiles: "deny",
    fallthrough: false,
    index: false
  }));
}

app.use((request, response) => {
  response.status(404).type("text/plain").send("Not found");
});

app.use((error, request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }
  const status = error.status === 403 || error.status === 404 ? 404 : 500;
  if (status !== 404) console.error("Static resource request failed.", error);
  response.status(status).type("text/plain").send(status === 404 ? "Not found" : "Internal server error");
});

const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  maxHttpBufferSize: 100_000,
  pingInterval: 25_000,
  pingTimeout: 20_000
});
const rooms = new Map();

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function reply(acknowledge, result) {
  if (typeof acknowledge === "function") acknowledge(result);
}

function normalizePlayerName(value) {
  if (typeof value !== "string") return null;
  const name = Array.from(value.replace(/[\u0000-\u001f\u007f]/g, "").trim())
    .slice(0, 16)
    .join("");
  return name || null;
}

function normalizeRoomCode(value) {
  if (typeof value !== "string") return null;
  const code = value.trim().toUpperCase();
  return new RegExp(`^[${ROOM_CODE_ALPHABET}]{${ROOM_CODE_LENGTH}}$`).test(code)
    ? code
    : null;
}

function normalizeSettings(input, base = DEFAULT_SETTINGS) {
  if (!isRecord(input)) return null;
  if (Object.keys(input).some(key => !SETTING_KEYS.has(key))) return null;

  const settings = { ...base, ...input };
  if (
    !VALID_MODES.has(settings.mode) ||
    !VALID_ROUNDS.has(settings.rounds) ||
    !VALID_TURN_DURATIONS.has(settings.turnDurationSeconds) ||
    !VALID_DIFFICULTIES.has(settings.startingDifficulty) ||
    typeof settings.colorProgression !== "boolean"
  ) return null;

  return settings;
}

function createRoomCode() {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    let code = "";
    for (let index = 0; index < ROOM_CODE_LENGTH; index += 1) {
      code += ROOM_CODE_ALPHABET[crypto.randomInt(ROOM_CODE_ALPHABET.length)];
    }
    if (!rooms.has(code)) return code;
  }
  throw new Error("Unable to allocate a unique room code.");
}

function createPlayer(name, room) {
  const color = PLAYER_COLORS.find(candidate =>
    !room.players.some(player => player.color.hex === candidate.hex)
  );
  if (!color) return null;

  return {
    id: crypto.randomUUID(),
    token: crypto.randomBytes(32).toString("base64url"),
    name,
    color: { ...color },
    connected: true,
    socketId: null,
    disconnectTimer: null
  };
}

function getRoomPauseState(room) {
  return {
    paused: room.paused,
    pausedBy: room.pausedBy,
    pausedByName: room.pausedByName,
    pausedRemainingSec: room.pausedRemainingSec
  };
}

function publicRoom(room) {
  return {
    code: room.code,
    state: room.state,
    ...getRoomPauseState(room),
    hostPlayerId: room.hostPlayerId,
    settings: { ...room.settings },
    connectedPlayerCount: room.players.filter(player => player.connected).length,
    players: room.players.map(player => ({
      id: player.id,
      name: player.name,
      color: { ...player.color },
      connected: player.connected,
      isHost: player.id === room.hostPlayerId
    }))
  };
}

function getMatchSnapshot(room) {
  if (!room.match) return null;
  return {
    room: publicRoom(room),
    ...getRoomPauseState(room),
    matchSeed: room.match.matchSeed,
    players: room.match.players.map(player => ({
      id: player.id,
      name: player.name,
      color: { ...player.color }
    })),
    settings: { ...room.match.settings },
    actionLog: room.match.actionLog.map(entry => ({ ...entry, action: { ...entry.action } }))
  };
}

function broadcastRoom(room) {
  io.to(room.code).emit("room_updated", publicRoom(room));
}

function clearRoomPause(room) {
  room.paused = false;
  room.pausedBy = null;
  room.pausedByName = null;
  room.pausedRemainingSec = null;
}

function resumeMatch(room) {
  if (!room.paused) return false;
  const remainingSec = room.pausedRemainingSec;
  clearRoomPause(room);
  io.to(room.code).emit("match_resumed", { remainingSec });
  broadcastRoom(room);
  return true;
}

function getExpectedMatchPlayer(match) {
  if (!match || match.awaitingNextRound || match.stageIndex > 2 || match.players.length === 0) return null;
  const startingIndex = match.currentRound % match.players.length;
  return match.players[(startingIndex + match.turnIndex) % match.players.length];
}

function appendMatchAction(room, playerId, action, actionId = null) {
  const match = room.match;
  const entry = {
    seq: ++match.sequence,
    playerId,
    action: { ...action }
  };
  match.actionLog.push(entry);
  if (actionId) match.processedActionIds.set(`${playerId}:${actionId}`, entry.seq);
  io.to(room.code).emit("online_action_broadcast", entry);
  return entry;
}

function advanceMatchTurn(match) {
  match.turnIndex += 1;
  if (match.turnIndex >= match.players.length) {
    match.turnIndex = 0;
    match.stageIndex += 1;
    if (match.stageIndex > 2) match.awaitingNextRound = true;
  }
}

function appendAutomaticPass(room, playerId, reason) {
  const match = room.match;
  const action = { type: "pass", reason };
  appendMatchAction(room, playerId, action);
  advanceMatchTurn(match);
}

function skipPermanentlyDepartedPlayers(room) {
  const match = room.match;
  let expectedPlayer = getExpectedMatchPlayer(match);
  while (
    expectedPlayer &&
    !room.players.some(player => player.id === expectedPlayer.id)
  ) {
    appendAutomaticPass(room, expectedPlayer.id, "player_left");
    expectedPlayer = getExpectedMatchPlayer(match);
  }
}

function notifyMatchPlayerLeft(room, player) {
  if (room.state !== "playing" || !room.match) return;
  io.to(room.code).emit("player_left_match", {
    playerId: player.id,
    name: player.name
  });
  const expectedPlayer = getExpectedMatchPlayer(room.match);
  if (expectedPlayer && expectedPlayer.id === player.id) {
    appendAutomaticPass(room, player.id, "player_left");
  }
}

function electHost(room) {
  const nextHost = room.players.find(player => player.connected);
  room.hostPlayerId = nextHost ? nextHost.id : null;
}

function clearDisconnectTimer(player) {
  if (player.disconnectTimer !== null) {
    clearTimeout(player.disconnectTimer);
    player.disconnectTimer = null;
  }
}

function deleteRoom(room) {
  room.players.forEach(clearDisconnectTimer);
  rooms.delete(room.code);
  io.to(room.code).emit("room_closed", { code: room.code });
}

function removePlayer(room, player) {
  if (room.paused && room.pausedBy === player.id) resumeMatch(room);
  notifyMatchPlayerLeft(room, player);
  clearDisconnectTimer(player);
  room.players = room.players.filter(candidate => candidate.id !== player.id);
  if (room.hostPlayerId === player.id) electHost(room);

  if (room.players.length === 0) {
    deleteRoom(room);
    return;
  }
  skipPermanentlyDepartedPlayers(room);
  broadcastRoom(room);
}

function getSocketMembership(socket) {
  const room = rooms.get(socket.data.roomCode);
  const player = room && room.players.find(candidate =>
    candidate.id === socket.data.playerId &&
    candidate.socketId === socket.id &&
    candidate.connected
  );
  return room && player ? { room, player } : null;
}

function emitActionError(socket, acknowledge, message) {
  const result = { ok: false, error: message };
  reply(acknowledge, result);
  socket.emit("room_error", result);
}

io.on("connection", socket => {
  socket.on("create_room", (payload, acknowledge) => {
    if (socket.data.roomCode) {
      emitActionError(socket, acknowledge, "Önce mevcut odanızdan ayrılın.");
      return;
    }
    if (!isRecord(payload)) {
      emitActionError(socket, acknowledge, "Oda bilgileri geçersiz.");
      return;
    }

    const name = normalizePlayerName(payload.name);
    const settings = normalizeSettings(payload.settings || {});
    if (!name || !settings) {
      emitActionError(socket, acknowledge, "Oyuncu adı veya oda ayarları geçersiz.");
      return;
    }

    const room = {
      code: createRoomCode(),
      hostPlayerId: null,
      settings,
      state: "waiting",
      paused: false,
      pausedBy: null,
      pausedByName: null,
      pausedRemainingSec: null,
      match: null,
      players: []
    };
    const player = createPlayer(name, room);
    if (!player) {
      emitActionError(socket, acknowledge, "Odada boş oyuncu rengi kalmadı.");
      return;
    }

    player.socketId = socket.id;
    room.hostPlayerId = player.id;
    room.players.push(player);
    rooms.set(room.code, room);
    socket.join(room.code);
    socket.data.roomCode = room.code;
    socket.data.playerId = player.id;

    reply(acknowledge, {
      ok: true,
      room: publicRoom(room),
      playerId: player.id,
      playerToken: player.token
    });
    broadcastRoom(room);
  });

  socket.on("join_room", (payload, acknowledge) => {
    if (socket.data.roomCode) {
      emitActionError(socket, acknowledge, "Önce mevcut odanızdan ayrılın.");
      return;
    }
    if (!isRecord(payload)) {
      emitActionError(socket, acknowledge, "Oda bilgileri geçersiz.");
      return;
    }

    const code = normalizeRoomCode(payload.code);
    const name = normalizePlayerName(payload.name);
    const room = code && rooms.get(code);
    if (!room) {
      emitActionError(socket, acknowledge, "Bu oda bulunamadı.");
      return;
    }
    if (room.state !== "waiting") {
      emitActionError(socket, acknowledge, "Bu maç başladı; yeni oyuncu katılamaz.");
      return;
    }
    if (!name) {
      emitActionError(socket, acknowledge, "Geçerli bir oyuncu adı girin.");
      return;
    }
    if (room.players.length >= MAX_PLAYERS) {
      emitActionError(socket, acknowledge, "Oda en fazla 6 oyuncu alabilir.");
      return;
    }

    const player = createPlayer(name, room);
    if (!player) {
      emitActionError(socket, acknowledge, "Odada boş oyuncu rengi kalmadı.");
      return;
    }

    player.socketId = socket.id;
    room.players.push(player);
    if (!room.hostPlayerId) room.hostPlayerId = player.id;
    socket.join(room.code);
    socket.data.roomCode = room.code;
    socket.data.playerId = player.id;

    reply(acknowledge, {
      ok: true,
      room: publicRoom(room),
      playerId: player.id,
      playerToken: player.token
    });
    broadcastRoom(room);
  });

  socket.on("reconnect_room", (payload, acknowledge) => {
    const currentMembership = getSocketMembership(socket);
    if (currentMembership) {
      const requestedCode = isRecord(payload) ? normalizeRoomCode(payload.code) : null;
      const requestedToken = isRecord(payload) && typeof payload.playerToken === "string"
        ? payload.playerToken
        : "";
      if (
        requestedCode === currentMembership.room.code &&
        requestedToken === currentMembership.player.token
      ) {
        reply(acknowledge, {
          ok: true,
          room: publicRoom(currentMembership.room),
          ...getRoomPauseState(currentMembership.room),
          playerId: currentMembership.player.id,
          playerToken: currentMembership.player.token,
          match: getMatchSnapshot(currentMembership.room)
        });
        return;
      }
    }
    if (socket.data.roomCode) {
      emitActionError(socket, acknowledge, "Bu bağlantı zaten bir odaya bağlı.");
      return;
    }
    if (!isRecord(payload)) {
      emitActionError(socket, acknowledge, "Bağlantı bilgileri geçersiz.");
      return;
    }

    const code = normalizeRoomCode(payload.code);
    const token = typeof payload.playerToken === "string" ? payload.playerToken : "";
    const room = code && rooms.get(code);
    const player = room && room.players.find(candidate => candidate.token === token);
    if (!player) {
      emitActionError(socket, acknowledge, "Oturum bulunamadı veya bağlantı süresi doldu.");
      return;
    }

    clearDisconnectTimer(player);
    if (player.socketId && player.socketId !== socket.id) {
      io.sockets.sockets.get(player.socketId)?.disconnect(true);
    }
    player.connected = true;
    player.socketId = socket.id;
    if (!room.hostPlayerId) room.hostPlayerId = player.id;
    socket.join(room.code);
    socket.data.roomCode = room.code;
    socket.data.playerId = player.id;

    reply(acknowledge, {
      ok: true,
      room: publicRoom(room),
      ...getRoomPauseState(room),
      playerId: player.id,
      playerToken: player.token,
      match: getMatchSnapshot(room)
    });
    broadcastRoom(room);
  });

  socket.on("update_room_settings", (payload, acknowledge) => {
    const membership = getSocketMembership(socket);
    if (!membership) {
      emitActionError(socket, acknowledge, "Önce bir odaya katılın.");
      return;
    }
    if (membership.room.hostPlayerId !== membership.player.id) {
      emitActionError(socket, acknowledge, "Oda ayarlarını yalnızca host değiştirebilir.");
      return;
    }
    if (membership.room.state !== "waiting") {
      emitActionError(socket, acknowledge, "Maç sırasında oda ayarları değiştirilemez.");
      return;
    }
    if (!isRecord(payload) || !isRecord(payload.settings)) {
      emitActionError(socket, acknowledge, "Oda ayarları geçersiz.");
      return;
    }

    const settings = normalizeSettings(payload.settings, membership.room.settings);
    if (!settings) {
      emitActionError(socket, acknowledge, "Oda ayarları geçersiz.");
      return;
    }
    membership.room.settings = settings;
    broadcastRoom(membership.room);
    reply(acknowledge, { ok: true, room: publicRoom(membership.room) });
  });

  socket.on("start_online_match", (...args) => {
    const acknowledge = args.find(argument => typeof argument === "function");
    const membership = getSocketMembership(socket);
    if (!membership) {
      emitActionError(socket, acknowledge, "Önce bir odaya katılın.");
      return;
    }
    if (membership.room.hostPlayerId !== membership.player.id) {
      emitActionError(socket, acknowledge, "Online maçı yalnızca host başlatabilir.");
      return;
    }
    if (membership.room.players.filter(player => player.connected).length < 2) {
      emitActionError(socket, acknowledge, "Maç için en az 2 bağlı oyuncu gerekir.");
      return;
    }
    if (membership.room.state !== "waiting") {
      emitActionError(socket, acknowledge, "Bu odada zaten bir maç sürüyor.");
      return;
    }

    const room = membership.room;
    room.state = "playing";
    clearRoomPause(room);
    room.match = {
      matchSeed: crypto.randomInt(0x1_0000_0000),
      players: room.players.filter(player => player.connected).map(player => ({
        id: player.id,
        name: player.name,
        color: { ...player.color }
      })),
      settings: { ...room.settings },
      actionLog: [],
      sequence: 0,
      currentRound: 0,
      stageIndex: 0,
      turnIndex: 0,
      awaitingNextRound: false,
      processedActionIds: new Map()
    };
    const match = getMatchSnapshot(room);
    broadcastRoom(room);
    io.to(room.code).emit("match_started", match);
    reply(acknowledge, { ok: true, match });
  });

  socket.on("pause_match", (payload, acknowledge) => {
    const membership = getSocketMembership(socket);
    if (!membership) {
      emitActionError(socket, acknowledge, "Önce bir odaya katılın.");
      return;
    }

    const { room, player } = membership;
    if (
      !isRecord(payload) ||
      normalizeRoomCode(payload.code) !== room.code ||
      payload.token !== player.token
    ) {
      emitActionError(socket, acknowledge, "Oda oturumu doğrulanamadı.");
      return;
    }
    if (room.state !== "playing" || !room.match) {
      emitActionError(socket, acknowledge, "Duraklatılabilecek aktif bir maç bulunamadı.");
      return;
    }
    if (room.paused) {
      emitActionError(socket, acknowledge, "Maç zaten duraklatılmış.");
      return;
    }

    let remainingSec = null;
    if (payload.remainingSec !== null) {
      if (!Number.isFinite(payload.remainingSec) || payload.remainingSec < 0) {
        emitActionError(socket, acknowledge, "Kalan süre bilgisi geçersiz.");
        return;
      }
      remainingSec = Math.ceil(payload.remainingSec);
      if (room.match.settings.turnDurationSeconds > 0) {
        remainingSec = Math.min(remainingSec, room.match.settings.turnDurationSeconds);
      }
    }

    room.paused = true;
    room.pausedBy = player.id;
    room.pausedByName = player.name;
    room.pausedRemainingSec = remainingSec;
    io.to(room.code).emit("match_paused", {
      pausedBy: player.id,
      pausedByName: player.name,
      remainingSec
    });
    broadcastRoom(room);
    reply(acknowledge, { ok: true });
  });

  socket.on("resume_match", (payload, acknowledge) => {
    const membership = getSocketMembership(socket);
    if (!membership) {
      emitActionError(socket, acknowledge, "Önce bir odaya katılın.");
      return;
    }

    const { room, player } = membership;
    if (
      !isRecord(payload) ||
      normalizeRoomCode(payload.code) !== room.code ||
      payload.token !== player.token
    ) {
      emitActionError(socket, acknowledge, "Oda oturumu doğrulanamadı.");
      return;
    }
    if (room.state !== "playing" || !room.match || !room.paused) {
      emitActionError(socket, acknowledge, "Devam ettirilebilecek duraklatılmış bir maç yok.");
      return;
    }
    if (player.id !== room.pausedBy && player.id !== room.hostPlayerId) {
      emitActionError(socket, acknowledge, "Maçı yalnızca duraklatan oyuncu veya host devam ettirebilir.");
      return;
    }

    const remainingSec = room.pausedRemainingSec;
    resumeMatch(room);
    reply(acknowledge, { ok: true, remainingSec });
  });

  socket.on("online_action", (payload, acknowledge) => {
    const membership = getSocketMembership(socket);
    if (!membership) {
      emitActionError(socket, acknowledge, "Önce bir odaya katılın.");
      return;
    }
    const { room, player } = membership;
    const token = isRecord(payload) && typeof payload.token === "string" ? payload.token : "";
    const code = isRecord(payload) ? normalizeRoomCode(payload.code) : null;
    if (code !== room.code || token !== player.token) {
      emitActionError(socket, acknowledge, "Oda oturumu doğrulanamadı.");
      return;
    }
    if (room.state !== "playing" || !room.match || !isRecord(payload.action)) {
      emitActionError(socket, acknowledge, "Aktif bir maç bulunamadı.");
      return;
    }

    const match = room.match;
    const rawAction = payload.action;
    if (room.paused && rawAction.type !== "return_to_room") {
      emitActionError(socket, acknowledge, "Maç duraklatılmışken hamle yapılamaz.");
      return;
    }
    const actionId = typeof payload.actionId === "string" &&
      /^[A-Za-z0-9_-]{1,80}$/.test(payload.actionId)
      ? payload.actionId
      : null;
    const actionKey = actionId ? `${player.id}:${actionId}` : null;
    if (actionKey && match.processedActionIds.has(actionKey)) {
      reply(acknowledge, { ok: true, seq: match.processedActionIds.get(actionKey), duplicate: true });
      return;
    }

    let action;
    if (rawAction.type === "place_region" &&
        typeof rawAction.regionId === "string" &&
        rawAction.regionId.length > 0 &&
        rawAction.regionId.length <= 128) {
      action = { type: "place_region", regionId: rawAction.regionId };
    } else if (rawAction.type === "place_numeric" &&
        (rawAction.barIndex === 0 || rawAction.barIndex === 1) &&
        Number.isInteger(rawAction.rangeIndex) &&
        rawAction.rangeIndex >= 0 &&
        rawAction.rangeIndex <= 100) {
      action = {
        type: "place_numeric",
        barIndex: rawAction.barIndex,
        rangeIndex: rawAction.rangeIndex
      };
    } else if (rawAction.type === "pass") {
      const reason = rawAction.reason === "timeout" || rawAction.reason === "player_left"
        ? rawAction.reason
        : null;
      action = reason ? { type: "pass", reason } : { type: "pass" };
    } else if (rawAction.type === "next_round" || rawAction.type === "return_to_room") {
      action = { type: rawAction.type };
    } else {
      emitActionError(socket, acknowledge, "Hamle biçimi geçersiz.");
      return;
    }

    if (action.type === "return_to_room") {
      if (player.id !== room.hostPlayerId) {
        emitActionError(socket, acknowledge, "Bekleme odasına yalnızca host dönebilir.");
        return;
      }
      appendMatchAction(room, player.id, action, actionId);
      clearRoomPause(room);
      room.state = "waiting";
      room.match = null;
      io.to(room.code).emit("match_returned_to_room", { room: publicRoom(room) });
      broadcastRoom(room);
      reply(acknowledge, { ok: true });
      return;
    }

    if (action.type === "next_round") {
      if (player.id !== room.hostPlayerId) {
        emitActionError(socket, acknowledge, "Sonraki turu yalnızca host başlatabilir.");
        return;
      }
      if (!match.awaitingNextRound) {
        emitActionError(socket, acknowledge, "Önce mevcut turun tamamlanması gerekir.");
        return;
      }
      const entry = appendMatchAction(room, player.id, action, actionId);
      match.currentRound += 1;
      match.stageIndex = 0;
      match.turnIndex = 0;
      match.awaitingNextRound = false;
      skipPermanentlyDepartedPlayers(room);
      reply(acknowledge, { ok: true, seq: entry.seq });
      return;
    }

    const expectedPlayer = getExpectedMatchPlayer(match);
    const isExpectedPlayer = expectedPlayer && expectedPlayer.id === player.id;
    const expectedRoomPlayer = expectedPlayer &&
      room.players.find(candidate => candidate.id === expectedPlayer.id);
    const isHostProxyPass = action.type === "pass" &&
      player.id === room.hostPlayerId &&
      (!expectedRoomPlayer || !expectedRoomPlayer.connected);
    if (!isExpectedPlayer && !isHostProxyPass) {
      emitActionError(socket, acknowledge, "Şu an sizin sıranız değil.");
      return;
    }
    if (
      (match.stageIndex === 0 && action.type === "place_numeric") ||
      (match.stageIndex > 0 && action.type === "place_region") ||
      (action.type === "place_numeric" && action.barIndex !== match.stageIndex - 1)
    ) {
      emitActionError(socket, acknowledge, "Hamle mevcut soru aşamasıyla eşleşmiyor.");
      return;
    }

    const entry = appendMatchAction(room, player.id, action, actionId);
    advanceMatchTurn(match);
    skipPermanentlyDepartedPlayers(room);
    reply(acknowledge, { ok: true, seq: entry.seq });
  });

  socket.on("leave_room", (...args) => {
    const acknowledge = args.find(argument => typeof argument === "function");
    const membership = getSocketMembership(socket);
    if (!membership) {
      reply(acknowledge, { ok: false, error: "Şu anda bir odada değilsiniz." });
      return;
    }

    socket.leave(membership.room.code);
    socket.data.roomCode = null;
    socket.data.playerId = null;
    removePlayer(membership.room, membership.player);
    reply(acknowledge, { ok: true });
  });

  socket.on("disconnect", () => {
    const room = rooms.get(socket.data.roomCode);
    const player = room && room.players.find(candidate =>
      candidate.id === socket.data.playerId &&
      candidate.socketId === socket.id
    );
    if (!room || !player) return;

    player.connected = false;
    player.socketId = null;
    if (room.hostPlayerId === player.id) electHost(room);
    player.disconnectTimer = setTimeout(() => {
      const currentRoom = rooms.get(room.code);
      const currentPlayer = currentRoom && currentRoom.players.find(candidate =>
        candidate.id === player.id &&
        candidate.token === player.token &&
        !candidate.connected
      );
      if (currentRoom && currentPlayer) removePlayer(currentRoom, currentPlayer);
    }, DISCONNECT_GRACE_MS);
    broadcastRoom(room);
  });
});

httpServer.listen(PORT, "0.0.0.0", () => {
  console.log(`Meridyen server listening on port ${PORT}`);
});

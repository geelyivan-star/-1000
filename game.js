(function () {
  "use strict";

  const T2Audio = (function () {
    let ctx = null;
    let isMuted = false;
    let musicTimer = null;
    let step = 0;

    const percussionPattern = new Array(1, 0, 1, 0, 2, 0, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0);
    const melodyPattern = new Array(
      0, 0, 349.23, 392.00, 440.00, 0, 392.00, 0, 329.63, 0, 261.63, 0, 0, 0, 0, 0,
      0, 0, 349.23, 392.00, 440.00, 0, 392.00, 0, 329.63, 0, 392.00, 0, 440.00, 0, 0, 0,
      0, 0, 349.23, 392.00, 440.00, 0, 392.00, 0, 329.63, 0, 261.63, 0, 0, 0, 0, 0,
      0, 0, 293.66, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0
    );

    function initContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === "suspended") ctx.resume();
    }

    function playMetallicHit(isHeavy) {
      if (!ctx || isMuted) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(isHeavy ? 115 : 85, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + (isHeavy ? 0.24 : 0.14));
      gain.gain.setValueAtTime(GAME_CONFIG.audio.musicVolume * (isHeavy ? 1.5 : 1.0), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (isHeavy ? 0.26 : 0.15));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + (isHeavy ? 0.27 : 0.16));
    }

    function playSynthLead(freq) {
      if (!ctx || isMuted || !freq) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);
      osc2.type = "square";
      osc2.frequency.setValueAtTime(freq * 0.5, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(950, now);
      filter.frequency.linearRampToValueAtTime(450, now + 0.45);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(GAME_CONFIG.audio.musicVolume * 0.7, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.5);
      osc2.stop(now + 0.5);
    }

    function playBassPulse(stepIdx) {
      if (!ctx || isMuted) return;
      if (stepIdx % 16 === 0 || stepIdx % 16 === 8) {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(stepIdx >= 48 ? 65.41 : 73.42, now);
        gain.gain.setValueAtTime(GAME_CONFIG.audio.musicVolume * 0.55, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.62);
      }
    }

    function tickMusic() {
      if (isMuted) return;
      const perc = percussionPattern[step % percussionPattern.length];
      if (perc > 0) playMetallicHit(perc === 2);
      const note = melodyPattern[step % melodyPattern.length];
      if (note > 0) playSynthLead(note);
      playBassPulse(step);
      step = (step + 1) % 64;
    }

    function startMusic() {
      initContext();
      stopMusic();
      step = 0;
      musicTimer = setInterval(tickMusic, GAME_CONFIG.audio.stepMs);
    }

    function stopMusic() {
      if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
      }
    }

    function playSfx(type) {
      initContext();
      if (!ctx || isMuted) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const vol = GAME_CONFIG.audio.sfxVolume;

      if (type === "shoot") {
        osc.type = "square";
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.12);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.14);
      } else if (type === "hammer") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(35, now + 0.28);
        gain.gain.setValueAtTime(vol * 1.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.31);
      } else if (type === "jump") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.15);
        gain.gain.setValueAtTime(vol * 0.8, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.17);
      } else if (type === "bonus") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(783.99, now + 0.08);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.23);
      } else if (type === "hit") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.linearRampToValueAtTime(70, now + 0.2);
        gain.gain.setValueAtTime(vol * 1.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.23);
      }
    }

    function toggleMute() {
      isMuted = !isMuted;
      if (!isMuted) initContext();
      return isMuted;
    }

    return { startMusic, stopMusic, playSfx, toggleMute };
  })();

  const state = {
    screen: "start",
    lives: GAME_CONFIG.rules.initialLives,
    energy: GAME_CONFIG.rules.initialEnergy,
    levelIndex: 0,
    kills: 0,
    playerX: GAME_CONFIG.player.startX,
    facing: 1,
    jumpTicksLeft: 0,
    shootCooldown: 0,
    hammerCooldown: 0,
    invulnTicks: 0,
    enemies: new Array(),
    bonuses: new Array(),
    pits: new Array(),
    projectiles: new Array(),
    loopId: null,
    statusMessage: "Система в норме."
  };

  const dom = {
    screenStart: document.getElementById("screen-start"),
    screenGame: document.getElementById("screen-game"),
    screenEnd: document.getElementById("screen-end"),
    uiLives: document.getElementById("ui-lives"),
    uiEnergy: document.getElementById("ui-energy"),
    uiLevel: document.getElementById("ui-level"),
    levelBg: document.getElementById("level-bg"),
    levelBanner: document.getElementById("level-banner"),
    gameWorld: document.getElementById("game-world"),
    player: document.getElementById("player"),
    hammerWave: document.getElementById("hammer-wave"),
    exitPortal: document.getElementById("exit-portal"),
    statusLog: document.getElementById("status-log"),
    endTitle: document.getElementById("end-title"),
    endReason: document.getElementById("end-reason"),
    endLevels: document.getElementById("end-levels"),
    endKills: document.getElementById("end-kills"),
    btnStart: document.getElementById("btn-start"),
    btnRestart: document.getElementById("btn-restart"),
    btnSound: document.getElementById("btn-sound")
  };

  function switchScreen(name) {
    state.screen = name;
    dom.screenStart.hidden = name !== "start";
    dom.screenGame.hidden = name !== "game";
    dom.screenEnd.hidden = name !== "end";
  }

  function loadLevel(index) {
    const template = GAME_CONFIG.levels[index];
    state.levelIndex = index;
    state.playerX = GAME_CONFIG.player.startX;
    state.facing = 1;
    state.jumpTicksLeft = 0;
    state.projectiles = new Array();
    state.invulnTicks = 15;

    state.pits = template.pits.map(function (p) { return { start: p.start, end: p.end }; });
    state.bonuses = template.bonuses.map(function (b, idx) {
      return { id: "b_" + idx, x: b.x, collected: false };
    });
    state.enemies = template.enemies.map(function (e, idx) {
      return { id: "e_" + idx, type: e.type, x: e.x, hp: e.hp, speed: e.speed, dir: e.dir };
    });

    dom.levelBg.className = "level-bg " + template.bgClass;
    dom.levelBanner.textContent = template.banner;
    state.statusMessage = "Загружена зона: " + template.name;
  }

  function startGame() {
    if (state.loopId) {
      clearInterval(state.loopId);
      state.loopId = null;
    }

    state.lives = GAME_CONFIG.rules.initialLives;
    state.energy = GAME_CONFIG.rules.initialEnergy;
    state.kills = 0;
    state.shootCooldown = 0;
    state.hammerCooldown = 0;

    loadLevel(0);
    switchScreen("game");
    updateUI();

    T2Audio.startMusic();
    state.loopId = setInterval(gameTick, GAME_CONFIG.rules.tickMs);
  }

  function handleAction(action) {
    if (action === "restart") {
      startGame();
      return;
    }
    if (state.screen !== "game") return;

    const pCfg = GAME_CONFIG.player;
    if (action === "left") {
      state.facing = -1;
      state.playerX = Math.max(2, state.playerX - pCfg.stepX);
    } else if (action === "right") {
      state.facing = 1;
      state.playerX = Math.min(94, state.playerX + pCfg.stepX);
    } else if (action === "jump") {
      if (state.jumpTicksLeft === 0) {
        state.jumpTicksLeft = pCfg.jumpDurationTicks;
        state.statusMessage = "Прыжок!";
        T2Audio.playSfx("jump");
      }
    } else if (action === "shoot") {

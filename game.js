// Heroes & Combat Stats
const HEROES = [
  { id: "mage", name: "Ember Mage", avatar: "🧙‍♂️", cost: 0, perk: "Fast Fireballs • Balanced", baseDmg: 10 },
  { id: "phoenix", name: "Phoenix Knight", avatar: "🦅", cost: 120, perk: "Burn Over Time + Heals", baseDmg: 13 },
  { id: "dragon", name: "Dragon Lord", avatar: "🐉", cost: 300, perk: "1.5× Dragon Inferno", baseDmg: 16 }
];

// 6 Unlockable Trophy Room Medals
const ACHIEVEMENTS = [
  { id: "first_kill", icon: "💀", title: "First Monster Slain" },
  { id: "kills_5", icon: "🔥", title: "5 Monsters Defeated" },
  { id: "deflector", icon: "🛡️", title: "Mid-Air Orb Deflector" },
  { id: "volcano", icon: "🌋", title: "Volcano Cataclysm" },
  { id: "collector", icon: "🐉", title: "Fire Hero Collector" },
  { id: "pvp_win", icon: "👑", title: "Family Duel Winner" }
];

// Paste your 105-question `const QUESTIONS = [ ... ];` array right here!
const QUESTIONS = [
  { mode: "junior", cat: "Space", q: "Which planet is known as the Red Planet?", te_q: "అరుణ గ్రహం అని ఏ గ్రహాన్ని పిలుస్తారు?", opts: ["Venus", "Mars", "Jupiter", "Saturn"], te_opts: ["శుక్రుడు", "అంగారకుడు (Mars)", "బృహస్పతి", "శని"], ans: 1 },
  { mode: "explorer", cat: "Space", q: "Which Indian mission landed near the Moon's south pole?", te_q: "చంద్రుని దక్షిణ ధ్రువం వద్ద దిగిన భారత అంతరిక్ష నౌక ఏది?", opts: ["Mangalyaan", "Chandrayaan-3", "Aditya-L1", "Gaganyaan"], te_opts: ["మంగళయాన్", "చంద్రయాన్-3", "ఆదిత్య-L1", "గగన్‌యాన్"], ans: 1 },
  { mode: "master", cat: "Biology", q: "What is the powerhouse of a biological cell?", te_q: "కణశక్తి భాండాగారం అని దేనిని పిలుస్తారు?", opts: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"], te_opts: ["కేంద్రకం", "రైబోజోమ్", "మైటోకాండ్రియా", "సైటోప్లాజమ్"], ans: 2 }
];

const BOSSES = [
  { name: "Shadow Imp 👾", hp: 140, atk: 8 },
  { name: "Frost Golem ❄️", hp: 200, atk: 11 },
  { name: "Iron Warlord 🛡️", hp: 260, atk: 14 },
  { name: "Storm Wyvern 🐲", hp: 330, atk: 17 },
  { name: "Inferno Titan 👹", hp: 420, atk: 20 }
];

// Persistent Profile
let profile = JSON.parse(localStorage.getItem("blazequest_v6") || "null") || {
  bestScore: 0,
  maxStage: 1,
  kills: 0,
  gems: 0,
  selectedHero: "mage",
  unlockedHeroes: ["mage"],
  achievements: [],
  lang: "en",
  musicTrack: 1
};

function saveProfile() {
  localStorage.setItem("blazequest_v6", JSON.stringify(profile));
  document.getElementById("best-score").textContent = profile.bestScore;
  document.getElementById("max-stage").textContent = profile.maxStage;
  document.getElementById("total-kills").textContent = profile.kills;
  document.getElementById("gems-display").textContent = profile.gems;
  document.getElementById("trophy-count").textContent = `${profile.achievements.length} / ${ACHIEVEMENTS.length} Unlocked`;
}

function unlockTrophy(id) {
  if (!profile.achievements.includes(id)) {
    profile.achievements.push(id);
    saveProfile();
    renderTrophies();
  }
}

document.getElementById("lang-btn").addEventListener("click", () => {
  profile.lang = profile.lang === "en" ? "te" : "en";
  document.getElementById("lang-btn").textContent = profile.lang === "en" ? "EN | తెలుగు" : "తెలుగు | EN";
  saveProfile();
});

// Active Battle State
let state = {
  inBattle: false,
  paused: false,
  battleType: "solo",
  mode: "explorer",
  stage: 1,
  score: 0,
  p1Hp: 100,
  p1MaxHp: 100,
  p2Hp: 140,
  p2MaxHp: 140,
  bossEnraged: false,
  rage: 100,
  shieldTimer: 0,
  shieldCharges: 2,
  healCharges: 2,
  bossAttackTimer: 0,
  bossFlash: 0,
  heroRecoil: 0,
  soundOn: true,
  usedQuestions: [],
  timerId: null
};

// Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// Web Audio SFX & Custom Soundtracks
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(freq, type = "sawtooth", duration = 0.14) {
  if (!state.soundOn) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.4, audioCtx.currentTime + duration);
  gain.gain.setValueAtTime(0.13, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

const TRACKS = [
  { name: "🎵 Off", tempo: 400, wave: "sine", notes: [] },
  { name: "🎵 Arena", tempo: 240, wave: "triangle", notes: [146.8, 174.6, 220.0, 196.0, 146.8, 261.6, 220.0, 174.6] },
  { name: "🎵 Cyber", tempo: 175, wave: "sawtooth", notes: [110.0, 220.0, 130.8, 261.6, 146.8, 293.7, 164.8, 329.6] },
  { name: "🎵 Zen", tempo: 480, wave: "sine", notes: [261.6, 329.6, 392.0, 523.3, 392.0, 329.6] }
];

let musicStep = 0;
let musicInterval = null;

function updateMusicBtn() {
  const tr = TRACKS[profile.musicTrack || 0];
  document.getElementById("music-btn").textContent = tr.name;
}

function startMusicLoop() {
  clearInterval(musicInterval);
  const tr = TRACKS[profile.musicTrack || 0];
  if (!tr || tr.notes.length === 0) return;

  musicInterval = setInterval(() => {
    if (!state.soundOn || !state.inBattle || state.paused) return;
    if (audioCtx.state === "suspended") audioCtx.resume();
    const freq = tr.notes[musicStep % tr.notes.length];
    musicStep++;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = tr.wave;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.045, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (tr.tempo / 1000) * 0.9);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + (tr.tempo / 1000) * 0.9);
  }, tr.tempo);
}

document.getElementById("music-btn").onclick = () => {
  profile.musicTrack = ((profile.musicTrack || 0) + 1) % TRACKS.length;
  saveProfile();
  updateMusicBtn();
  startMusicLoop();
};
updateMusicBtn();

// Ambient Embers
const bgCanvas = document.getElementById("bg-embers");
const bgCtx = bgCanvas.getContext("2d");
let bgEmbers = Array.from({ length: 28 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: 1.2 + Math.random() * 2.5,
  vy: -0.5 - Math.random() * 0.9
}));

function animateBg() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  bgEmbers.forEach((e) => {
    e.y += e.vy;
    if (e.y < 0) { e.y = bgCanvas.height; e.x = Math.random() * bgCanvas.width; }
    bgCtx.fillStyle = "rgba(255, 100, 0, 0.35)";
    bgCtx.beginPath();
    bgCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    bgCtx.fill();
  });
  requestAnimationFrame(animateBg);
}
animateBg();

// Render Heroes & Trophy Room
function renderHeroes() {
  const box = document.getElementById("hero-selector");
  box.innerHTML = "";
  HEROES.forEach((h) => {
    const unlocked = profile.unlockedHeroes.includes(h.id);
    const selected = profile.selectedHero === h.id;
    const btn = document.createElement("button");
    btn.className = `hero-tile ${selected ? "selected" : ""}`;
    btn.innerHTML = `
      <div class="hero-emoji">${h.avatar}</div>
      <h4>${h.name}</h4>
      <div class="hero-perk">${h.perk}</div>
      <span class="hero-cost">${selected ? "✓ Ready" : unlocked ? "Equip" : `💎 ${h.cost}`}</span>
    `;
    btn.onclick = () => {
      if (unlocked) {
        profile.selectedHero = h.id;
        saveProfile();
        renderHeroes();
      } else if (profile.gems >= h.cost) {
        profile.gems -= h.cost;
        profile.unlockedHeroes.push(h.id);
        profile.selectedHero = h.id;
        unlockTrophy("collector");
        saveProfile();
        renderHeroes();
      } else {
        alert(`Defeat monsters to earn ${h.cost - profile.gems} more Gems!`);
      }
    };
    box.appendChild(btn);
  });
}

function renderTrophies() {
  const row = document.getElementById("achievements-row");
  row.innerHTML = "";
  ACHIEVEMENTS.forEach((a) => {
    const unlocked = profile.achievements.includes(a.id);
    const div = document.createElement("div");
    div.className = `ach-card ${unlocked ? "unlocked" : ""}`;
    div.innerHTML = `<span>${unlocked ? a.icon : "🔒"}</span><span>${a.title}</span>`;
    row.appendChild(div);
  });
}

saveProfile();
renderHeroes();
renderTrophies();

// Battle Type Switch
document.getElementById("type-solo").onclick = () => {
  state.battleType = "solo";
  document.getElementById("type-solo").classList.add("active");
  document.getElementById("type-pvp").classList.remove("active");
};
document.getElementById("type-pvp").onclick = () => {
  state.battleType = "pvp";
  document.getElementById("type-pvp").classList.add("active");
  document.getElementById("type-solo").classList.remove("active");
};

// LIVE ACTION CANVAS ENGINE
const canvas = document.getElementById("battle-canvas");
const ctx = canvas.getContext("2d");
let projectiles = [];
let particles = [];
let floatingTexts = [];
let shakeFrames = 0;

function resizeCanvas() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}
window.addEventListener("resize", resizeCanvas);

function spawnFireBurst(x, y, color, count = 25) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = 1.5 + Math.random() * 5.5;
    particles.push({
      x, y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 1,
      life: 22 + Math.random() * 20,
      color
    });
  }
}

function addFloatText(x, y, text, color) {
  floatingTexts.push({ x, y, text, color, life: 45 });
}

function shootProjectile(fromPlayer, dmg, size, color, label = "", vyOffset = 0) {
  const startX = fromPlayer ? 75 : canvas.width - 75;
  const targetX = fromPlayer ? canvas.width - 75 : 75;
  const y = canvas.height * 0.56 + (Math.random() - 0.5) * 26;
  projectiles.push({
    fromPlayer, x: startX, y, targetX,
    vx: fromPlayer ? 11 : -8.5,
    vy: vyOffset,
    dmg, size, color, label
  });
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (state.inBattle && !state.paused) {
    state.rage = Math.min(100, state.rage + 0.45);
    document.getElementById("rage-fill").style.width = `${state.rage}%`;
    document.getElementById("rage-text").textContent = `${Math.floor(state.rage)}%`;

    const ultBtn = document.getElementById("btn-volcano");
    if (state.rage >= 100) ultBtn.classList.add("ready");
    else ultBtn.classList.remove("ready");

    if (state.shieldTimer > 0) state.shieldTimer--;

    // Check Enraged Boss 2nd Phase (< 50% HP)
    if (!state.bossEnraged && state.p2Hp <= state.p2MaxHp * 0.5 && state.p2Hp > 0) {
      state.bossEnraged = true;
      shakeFrames = 18;
      spawnFireBurst(canvas.width - 68, canvas.height * 0.55, "#ff0044", 55);
      addFloatText(canvas.width - 90, 40, "🔥 BOSS ENRAGED!", "#ff4d6d");
      playSound(150, "sawtooth", 0.35);
    }

    // Boss Attacks (Faster + Triple Spread Shot when Enraged!)
    state.bossAttackTimer++;
    const baseInterval = state.mode === "junior" ? 190 : state.mode === "explorer" ? 150 : 115;
    const interval = state.bossEnraged ? Math.round(baseInterval * 0.72) : baseInterval;

    if (state.bossAttackTimer >= interval) {
      state.bossAttackTimer = 0;
      const boss = BOSSES[(state.stage - 1) % BOSSES.length];
      if (state.bossEnraged) {
        shootProjectile(false, Math.round(boss.atk * 0.85), 13, "#ff0054", "", -1.2);
        shootProjectile(false, boss.atk, 15, "#a855f7", "", 0);
        shootProjectile(false, Math.round(boss.atk * 0.85), 13, "#ff0054", "", 1.2);
      } else {
        shootProjectile(false, boss.atk, 15, "#a855f7");
      }
      playSound(190, "sawtooth", 0.18);
    }
  }

  ctx.save();
  if (shakeFrames > 0) {
    ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
    shakeFrames--;
  }

  const lavaGrad = ctx.createLinearGradient(0, canvas.height - 40, 0, canvas.height);
  lavaGrad.addColorStop(0, "rgba(255, 60, 0, 0)");
  lavaGrad.addColorStop(1, "rgba(255, 60, 0, 0.45)");
  ctx.fillStyle = lavaGrad;
  ctx.fillRect(0, canvas.height - 40, canvas.width, 40);

  if (state.inBattle && Math.random() < 0.35) {
    particles.push({
      x: Math.random() * canvas.width,
      y: canvas.height - 8,
      vx: (Math.random() - 0.5) * 1.2,
      vy: -1.5 - Math.random() * 2,
      life: 30,
      color: "#ff7b00"
    });
  }

  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  const bob = Math.sin(Date.now() / 180) * 4;
  if (state.heroRecoil > 0) state.heroRecoil--;
  const heroX = 68 - state.heroRecoil * 2;
  const heroY = canvas.height * 0.62 + bob;

  ctx.beginPath();
  ctx.arc(heroX, heroY - 14, 34, 0, Math.PI * 2);
  ctx.fillStyle = state.shieldTimer > 0 ? "rgba(56, 189, 248, 0.35)" : "rgba(255, 115, 0, 0.22)";
  ctx.fill();
  if (state.shieldTimer > 0) {
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  ctx.font = "58px serif";
  ctx.textAlign = "center";
  ctx.fillText(hero.avatar, heroX, heroY);

  const boss = BOSSES[(state.stage - 1) % BOSSES.length];
  const bossIcon = state.battleType === "pvp" ? "🧝‍♀️" : boss.name.split(" ").pop();
  if (state.bossFlash > 0) state.bossFlash--;
  const bossX = canvas.width - 68 + (state.bossFlash > 0 ? (Math.random() - 0.5) * 10 : 0);
  const bossY = canvas.height * 0.62 - bob;

  ctx.beginPath();
  ctx.arc(bossX, bossY - 14, state.bossEnraged ? 46 : 38, 0, Math.PI * 2);
  ctx.fillStyle = state.bossFlash > 0
    ? "rgba(255, 0, 0, 0.6)"
    : state.bossEnraged
    ? "rgba(255, 0, 85, 0.42)"
    : "rgba(168, 85, 247, 0.24)";
  ctx.fill();

  ctx.font = state.bossEnraged ? "74px serif" : "64px serif";
  ctx.fillText(bossIcon, bossX, bossY);

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.x += p.vx;
    p.y += p.vy || 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 18;
    ctx.shadowColor = p.color;
    ctx.fill();
    ctx.shadowBlur = 0;
    spawnFireBurst(p.x, p.y, p.color, 2);

    const hit = p.fromPlayer ? p.x >= p.targetX : p.x <= p.targetX;
    if (hit) {
      spawnFireBurst(p.targetX, p.y, p.color, p.size * 2);
      shakeFrames = Math.min(14, Math.floor(p.size * 0.7));
      playSound(p.fromPlayer ? 320 : 140, "square", 0.14);

      if (p.fromPlayer) {
        state.p2Hp = Math.max(0, state.p2Hp - p.dmg);
        state.bossFlash = 8;
        state.score += p.dmg * 15;
        addFloatText(canvas.width - 75, 45 + Math.random() * 25, `-${p.dmg}${p.label}`, "#fde047");
        updateHud();
        if (state.p2Hp <= 0 && state.inBattle) handleVictory();
      } else {
        const finalDmg = state.shieldTimer > 0 ? Math.max(1, Math.round(p.dmg * 0.25)) : p.dmg;
        state.p1Hp = Math.max(0, state.p1Hp - finalDmg);
        addFloatText(75, 50, state.shieldTimer > 0 ? `🛡️ -${finalDmg}` : `-${finalDmg}`, "#f87171");
        updateHud();
        if (state.p1Hp <= 0 && state.inBattle) handleDefeat();
      }
      projectiles.splice(i, 1);
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life--;
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = Math.max(0, pt.life / 35);
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    if (pt.life <= 0) particles.splice(i, 1);
  }
  ctx.globalAlpha = 1;

  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y -= 1.1;
    ft.life--;
    ctx.font = "900 17px sans-serif";
    ctx.fillStyle = ft.color;
    ctx.globalAlpha = Math.max(0, ft.life / 45);
    ctx.fillText(ft.text, ft.x, ft.y);
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }
  ctx.globalAlpha = 1;

  ctx.restore();
  requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);

// MID-AIR FIREBALL DEFLECTING + RAPID FIRE ON CANVAS TAP
canvas.addEventListener("pointerdown", (e) => {
  if (!state.inBattle || state.paused) return;
  const rect = canvas.getBoundingClientRect();
  const tapX = (e.clientX - rect.left) * (canvas.width / rect.width);
  const tapY = (e.clientY - rect.top) * (canvas.height / rect.height);

  // Check if player tapped near any incoming enemy projectile to deflect it!
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    if (!p.fromPlayer && Math.hypot(p.x - tapX, p.y - tapY) < 42) {
      spawnFireBurst(p.x, p.y, "#38bdf8", 32);
      addFloatText(p.x, p.y - 10, "💥 DEFLECTED!", "#7dd3fc");
      playSound(740, "triangle", 0.16);
      state.score += 100;
      state.rage = Math.min(100, state.rage + 15);
      unlockTrophy("deflector");
      projectiles.splice(i, 1);
      updateHud();
      return;
    }
  }
  fireBasicAttack();
});

function fireBasicAttack() {
  if (!state.inBattle || state.paused) return;
  if (state.rage < 15) {
    addFloatText(75, 80, "Recharging!", "#94a3b8");
    return;
  }
  state.rage -= 15;
  state.heroRecoil = 5;
  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  shootProjectile(true, hero.baseDmg, 11, "#ff6b00");
  playSound(520, "triangle", 0.1);
}

document.getElementById("btn-fireball").onclick = fireBasicAttack;

// 100% RAGE VOLCANO CATACLYSM ULTIMATE (8-Meteor Screen Finisher!)
document.getElementById("btn-volcano").onclick = () => {
  if (!state.inBattle || state.paused || state.rage < 100) return;
  state.rage = 0;
  shakeFrames = 25;
  unlockTrophy("volcano");
  addFloatText(canvas.width * 0.5, 45, "🌋 VOLCANO CATACLYSM!", "#ffbe0b");
  playSound(680, "sawtooth", 0.4);

  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  for (let m = 0; m < 8; m++) {
    setTimeout(() => {
      if (!state.inBattle) return;
      shootProjectile(true, Math.round(hero.baseDmg * 1.4), 18, m % 2 === 0 ? "#ff2a00" : "#ffbe0b", " 🌋");
    }, m * 95);
  }
};

// Puzzle Wave
document.getElementById("btn-puzzle-boost").onclick = () => {
  if (!state.inBattle) return;
  state.paused = true;
  document.getElementById("puzzle-panel").classList.remove("hidden");
  document.getElementById("quiz-panel").classList.add("hidden");
  openQuickPuzzle();
};

document.getElementById("close-puzzle-btn").onclick = () => {
  document.getElementById("puzzle-panel").classList.add("hidden");
  state.paused = false;
};

function openQuickPuzzle() {
  const size = state.mode === "junior" ? 3 : 4;
  const total = size * size;
  const count = state.mode === "junior" ? 3 : 4;
  const grid = document.getElementById("puzzle-grid");
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  grid.innerHTML = "";

  const positions = Array.from({ length: total }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, count);
  let nextNum = 1;
  document.getElementById("puzzle-hint").textContent = `Tap numbers 1 to ${count} fast to fire a Triple Flame Wave!`;

  for (let i = 0; i < total; i++) {
    const tile = document.createElement("button");
    tile.className = "rune-tile";
    const idx = positions.indexOf(i);
    if (idx !== -1) {
      const val = idx + 1;
      tile.textContent = val;
      tile.classList.add("lit");
      tile.onclick = () => {
        if (val === nextNum) {
          tile.classList.remove("lit");
          tile.classList.add("solved");
          playSound(450 + val * 80, "triangle", 0.1);
          nextNum++;
          if (nextNum > count) {
            document.getElementById("puzzle-panel").classList.add("hidden");
            state.paused = false;
            state.rage = 100;
            const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
            [0, 120, 240].forEach((delay) => {
              setTimeout(() => shootProjectile(true, hero.baseDmg + 8, 15, "#ff2a00", " WAVE!"), delay);
            });
          }
        } else {
          tile.classList.add("wrong");
          setTimeout(() => {
            document.getElementById("puzzle-panel").classList.add("hidden");
            state.paused = false;
          }, 300);
        }
      };
    } else {
      tile.textContent = "🔥";
    }
    grid.appendChild(tile);
  }
}

// Brain Meteor Quiz
document.getElementById("btn-knowledge-meteor").onclick = () => {
  if (!state.inBattle) return;
  state.paused = true;
  document.getElementById("quiz-panel").classList.remove("hidden");
  document.getElementById("puzzle-panel").classList.add("hidden");
  openMeteorQuiz();
};

function openMeteorQuiz() {
  const unused = QUESTIONS.filter((q) => q.mode === state.mode && !state.usedQuestions.includes(q.q));
  const pool = unused.length > 0 ? unused : QUESTIONS.filter((q) => q.mode === state.mode);
  const qObj = pool[Math.floor(Math.random() * pool.length)];
  state.usedQuestions.push(qObj.q);
  const isTe = profile.lang === "te" && qObj.te_q;

  document.getElementById("question-cat").textContent = `☄️ ${qObj.cat}`;
  document.getElementById("question-text").textContent = isTe ? qObj.te_q : qObj.q;

  const optsGrid = document.getElementById("options-grid");
  optsGrid.innerHTML = "";

  let timeLeft = state.mode === "junior" ? 18 : 12;
  document.getElementById("quiz-timer").textContent = timeLeft;
  clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("quiz-timer").textContent = Math.max(0, timeLeft);
    document.getElementById("timer-fill").style.width = `${(timeLeft / 15) * 100}%`;
    if (timeLeft <= 0) {
      clearInterval(state.timerId);
      document.getElementById("quiz-panel").classList.add("hidden");
      state.paused = false;
    }
  }, 1000);

  const opts = isTe ? qObj.te_opts : qObj.opts;
  opts.forEach((txt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = txt;
    btn.onclick = () => {
      clearInterval(state.timerId);
      const ok = idx === qObj.ans;
      btn.classList.add(ok ? "correct" : "wrong");
      setTimeout(() => {
        document.getElementById("quiz-panel").classList.add("hidden");
        state.paused = false;
        if (ok) {
          state.rage = 100;
          const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
          const meteorDmg = hero.baseDmg * 5;
          shootProjectile(true, meteorDmg, 24, "#facc15", " METEOR!");
          if (hero.id === "phoenix") {
            state.p1Hp = Math.min(state.p1MaxHp, state.p1Hp + 20);
            addFloatText(75, 45, "+20 HP!", "#4ade80");
            updateHud();
          }
        } else {
          shootProjectile(true, 6, 8, "#fbbf24");
        }
      }, 450);
    };
    optsGrid.appendChild(btn);
  });
}

// Shield & Heal
document.getElementById("btn-shield").onclick = () => {
  if (!state.inBattle || state.shieldCharges <= 0) return;
  state.shieldCharges--;
  state.shieldTimer = 240;
  document.getElementById("shield-charges").textContent = state.shieldCharges;
  if (state.shieldCharges === 0) document.getElementById("btn-shield").disabled = true;
  playSound(640, "sine", 0.2);
};

document.getElementById("btn-heal").onclick = () => {
  if (!state.inBattle || state.healCharges <= 0) return;
  state.healCharges--;
  state.p1Hp = Math.min(state.p1MaxHp, state.p1Hp + 40);
  addFloatText(75, 45, "+40 HP!", "#4ade80");
  document.getElementById("heal-charges").textContent = state.healCharges;
  if (state.healCharges === 0) document.getElementById("btn-heal").disabled = true;
  playSound(720, "sine", 0.2);
  updateHud();
};

document.getElementById("sound-btn").onclick = () => {
  state.soundOn = !state.soundOn;
  document.getElementById("sound-btn").textContent = state.soundOn ? "🔊" : "🔇";
};

document.getElementById("home-btn").onclick = goHome;
document.getElementById("modal-home-btn").onclick = goHome;

function goHome() {
  state.inBattle = false;
  clearInterval(state.timerId);
  document.getElementById("end-modal").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("active");
  document.getElementById("home-screen").classList.add("active");
  document.getElementById("home-btn").classList.add("hidden");
  renderHeroes();
  renderTrophies();
}

document.querySelectorAll(".mode-card").forEach((btn) => {
  btn.onclick = () => {
    state.mode = btn.dataset.mode;
    state.stage = 1;
    state.score = 0;
    startBattle();
  };
});

function startBattle() {
  document.getElementById("home-screen").classList.remove("active");
  document.getElementById("game-screen").classList.add("active");
  document.getElementById("home-btn").classList.remove("hidden");
  document.getElementById("end-modal").classList.add("hidden");
  document.getElementById("puzzle-panel").classList.add("hidden");
  document.getElementById("quiz-panel").classList.add("hidden");
  resizeCanvas();

  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  const boss = BOSSES[(state.stage - 1) % BOSSES.length];

  state.p1MaxHp = 100;
  state.p1Hp = 100;
  state.p2MaxHp = state.battleType === "pvp" ? 150 : boss.hp + (state.stage - 1) * 40;
  state.p2Hp = state.p2MaxHp;
  state.bossEnraged = false;
  state.rage = 100;
  state.shieldCharges = 2;
  state.healCharges = 2;
  state.bossAttackTimer = 0;
  state.paused = false;
  state.inBattle = true;
  projectiles = [];

  document.getElementById("shield-charges").textContent = "2";
  document.getElementById("heal-charges").textContent = "2";
  document.getElementById("btn-shield").disabled = false;
  document.getElementById("btn-heal").disabled = false;

  document.getElementById("left-fighter-name").textContent = `${hero.avatar} Lv.${state.stage}`;
  document.getElementById("boss-name").textContent = state.battleType === "pvp" ? "Rival Mage 🧝‍♀️" : boss.name;
  updateHud();
  startMusicLoop();
}

function updateHud() {
  document.getElementById("player-hp-fill").style.width = `${(state.p1Hp / state.p1MaxHp) * 100}%`;
  document.getElementById("player-hp-text").textContent = `${state.p1Hp} / ${state.p1MaxHp}`;
  document.getElementById("boss-hp-fill").style.width = `${(state.p2Hp / state.p2MaxHp) * 100}%`;
  document.getElementById("boss-hp-text").textContent = `${state.p2Hp} / ${state.p2MaxHp}`;
  document.getElementById("current-score").textContent = state.score;
  document.getElementById("combo-text").textContent = `Stage ${state.stage}`;
}

function handleVictory() {
  state.inBattle = false;
  spawnFireBurst(canvas.width - 75, canvas.height * 0.5, "#ff3c00", 90);
  playSound(760, "triangle", 0.45);

  const gems = Math.round((30 + state.stage * 10) * (state.mode === "master" ? 1.5 : 1));
  profile.kills++;
  profile.gems += gems;
  profile.bestScore = Math.max(profile.bestScore, state.score);
  profile.maxStage = Math.max(profile.maxStage, state.stage + 1);

  unlockTrophy("first_kill");
  if (profile.kills >= 5) unlockTrophy("kills_5");
  if (state.battleType === "pvp") unlockTrophy("pvp_win");
  saveProfile();

  document.getElementById("end-emoji").textContent = "💀🔥";
  document.getElementById("end-title").textContent = "MONSTER ANNIHILATED!";
  document.getElementById("end-summary").textContent = `Total Kills: ${profile.kills} • Score: ${state.score}`;
  document.getElementById("end-gems").textContent = `+${gems} 💎 Fire Gems Looted!`;

  const btn = document.getElementById("modal-primary-btn");
  btn.textContent = "Hunt Next Monster 🔥";
  btn.onclick = () => { state.stage++; startBattle(); };
  document.getElementById("end-modal").classList.remove("hidden");
}

function handleDefeat() {
  state.inBattle = false;
  playSound(120, "sawtooth", 0.45);
  profile.bestScore = Math.max(profile.bestScore, state.score);
  profile.gems += 5;
  saveProfile();

  document.getElementById("end-emoji").textContent = "💥";
  document.getElementById("end-title").textContent = "Defeated in Battle!";
  document.getElementById("end-summary").textContent = `Score: ${state.score} • Keep upgrading your hero!`;
  document.getElementById("end-gems").textContent = "+5 💎 Survival Gems";

  const btn = document.getElementById("modal-primary-btn");
  btn.textContent = "Fight Again ⚔️";
  btn.onclick = () => { state.stage = 1; state.score = 0; startBattle(); };
  document.getElementById("end-modal").classList.remove("hidden");
}

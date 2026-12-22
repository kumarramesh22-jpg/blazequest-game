// Offline Question Bank (Easily expandable!)
const QUESTIONS = [
  // JUNIOR (Kids 6-12)
  { mode: "junior", q: "Which planet is known as the Red Planet?", opts: ["Venus", "Mars", "Jupiter", "Saturn"], ans: 1 },
  { mode: "junior", q: "How many legs does a spider have?", opts: ["6", "8", "10", "4"], ans: 1 },
  { mode: "junior", q: "What do plants need from sunlight to make food?", opts: ["Energy", "Snow", "Sand", "Smoke"], ans: 0 },
  { mode: "junior", q: "Which is the largest land animal on Earth?", opts: ["Lion", "Giraffe", "African Elephant", "Rhino"], ans: 2 },
  { mode: "junior", q: "What freezes to become ice?", opts: ["Milk", "Water", "Oil", "Juice"], ans: 1 },
  { mode: "junior", q: "Which bird is the national bird of India?", opts: ["Parrot", "Peacock", "Eagle", "Swan"], ans: 1 },
  { mode: "junior", q: "How many colors are in a rainbow?", opts: ["5", "6", "7", "8"], ans: 2 },
  { mode: "junior", q: "What gas do humans breathe in to stay alive?", opts: ["Oxygen", "Helium", "Carbon", "Neon"], ans: 0 },
  { mode: "junior", q: "Which shape has 3 sides?", opts: ["Square", "Circle", "Triangle", "Rectangle"], ans: 2 },
  { mode: "junior", q: "What is the baby of a frog called?", opts: ["Kitten", "Tadpole", "Cub", "Calf"], ans: 1 },

  // EXPLORER (Teens & Adults)
  { mode: "explorer", q: "Which Indian space mission successfully landed near the Moon's south pole?", opts: ["Mangalyaan", "Chandrayaan-3", "Aditya-L1", "Gaganyaan"], ans: 1 },
  { mode: "explorer", q: "What is the chemical symbol for Gold?", opts: ["Go", "Gd", "Au", "Ag"], ans: 2 },
  { mode: "explorer", q: "Which organ in the human body pumps blood?", opts: ["Lungs", "Brain", "Heart", "Liver"], ans: 2 },
  { mode: "explorer", q: "Which is the longest river in the world?", opts: ["Amazon", "Nile", "Ganga", "Yangtze"], ans: 1 },
  { mode: "explorer", q: "What is the hardest natural substance on Earth?", opts: ["Iron", "Diamond", "Quartz", "Granite"], ans: 1 },
  { mode: "explorer", q: "How many continents are there on Earth?", opts: ["5", "6", "7", "8"], ans: 2 },
  { mode: "explorer", q: "Which vitamin do we get mainly from sunlight?", opts: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], ans: 3 },
  { mode: "explorer", q: "What is the speed of light approximately?", opts: ["300,000 km/s", "150,000 km/s", "3,000 km/s", "30,000 km/s"], ans: 0 },
  { mode: "explorer", q: "Which planet has the most prominent ring system?", opts: ["Mars", "Uranus", "Saturn", "Neptune"], ans: 2 },
  { mode: "explorer", q: "Who invented the telephone?", opts: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Isaac Newton"], ans: 1 },

  // MASTER (Brainiacs & Seniors)
  { mode: "master", q: "Which element has the atomic number 1?", opts: ["Helium", "Oxygen", "Hydrogen", "Carbon"], ans: 2 },
  { mode: "master", q: "What is the powerhouse of a biological cell?", opts: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"], ans: 2 },
  { mode: "master", q: "In which year did India launch its first satellite, Aryabhata?", opts: ["1969", "1975", "1984", "1991"], ans: 1 },
  { mode: "master", q: "Which layer of Earth's atmosphere contains the ozone layer?", opts: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], ans: 1 },
  { mode: "master", q: "What is the SI unit of electrical resistance?", opts: ["Volt", "Ampere", "Ohm", "Watt"], ans: 2 },
  { mode: "master", q: "Which ancient Indian mathematician introduced the concept of zero as a number?", opts: ["Brahmagupta", "Bhaskara II", "Panini", "Charaka"], ans: 0 },
  { mode: "master", q: "Which metal remains liquid at room temperature?", opts: ["Gallium", "Mercury", "Sodium", "Lead"], ans: 1 },
  { mode: "master", q: "What is the rarest human blood type?", opts: ["O-negative", "B-negative", "AB-negative", "A-positive"], ans: 2 },
  { mode: "master", q: "Which phenomenon causes the sky to appear blue?", opts: ["Refraction", "Rayleigh Scattering", "Diffraction", "Reflection"], ans: 1 },
  { mode: "master", q: "How many bones are in an adult human body?", opts: ["196", "206", "216", "226"], ans: 1 }
];

const BOSSES = [
  { name: "Shadow Imp 👾", hp: 90, atk: 14, color: "#a855f7" },
  { name: "Frost Golem ❄️", hp: 120, atk: 18, color: "#38bdf8" },
  { name: "Iron Knight 🛡️", hp: 150, atk: 22, color: "#94a3b8" },
  { name: "Storm Wyvern 🐲", hp: 180, atk: 26, color: "#facc15" },
  { name: "Inferno Titan 👹", hp: 220, atk: 30, color: "#ef4444" }
];

// Game State
let state = {
  mode: "explorer",
  stage: 1,
  score: 0,
  combo: 1,
  playerHp: 100,
  playerMaxHp: 100,
  bossHp: 100,
  bossMaxHp: 100,
  charge: 50,
  soundOn: true,
  usedQuestions: [],
  timerId: null
};

// Load saved stats
const saved = JSON.parse(localStorage.getItem("blazequest_save") || '{"bestScore":0,"maxStage":1}');
document.getElementById("best-score").textContent = saved.bestScore;
document.getElementById("max-stage").textContent = saved.maxStage;

// Register Service Worker for Offline Play
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then(() => {
    document.getElementById("offline-badge").classList.remove("hidden");
  }).catch(() => {});
}

// Sound Effects (Web Audio API - zero external audio files needed)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq, type = "sine", duration = 0.15) {
  if (!state.soundOn) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// Canvas Fire & Battle Animation
const canvas = document.getElementById("battle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let fireball = null;
let shakeFrames = 0;

function resizeCanvas() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}
window.addEventListener("resize", resizeCanvas);

function spawnExplosion(x, y, color, count = 28) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 4.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 25 + Math.random() * 20,
      color
    });
  }
}

function launchProjectile(fromLeft, isSuper, onHit) {
  const startX = fromLeft ? 65 : canvas.width - 65;
  const targetX = fromLeft ? canvas.width - 65 : 65;
  const y = canvas.height * 0.55;
  fireball = {
    x: startX,
    targetX,
    y,
    vx: fromLeft ? (isSuper ? 11 : 7) : -8,
    radius: fromLeft ? (isSuper ? 18 : 11) : 13,
    color: fromLeft ? (isSuper ? "#ff5500" : "#fbbf24") : "#a855f7",
    onHit
  };
}

function renderArena() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  if (shakeFrames > 0) {
    ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
    shakeFrames--;
  }

  // Ground glow
  ctx.fillStyle = "rgba(255, 115, 0, 0.12)";
  ctx.fillRect(0, canvas.height - 28, canvas.width, 28);

  // Hero & Boss Avatars
  ctx.font = "42px serif";
  ctx.textAlign = "center";
  ctx.fillText("🧙‍♂️", 58, canvas.height * 0.65);

  const boss = BOSSES[(state.stage - 1) % BOSSES.length];
  const bossIcon = boss.name.split(" ").pop();
  ctx.fillText(bossIcon, canvas.width - 58, canvas.height * 0.65);

  // Fireball
  if (fireball) {
    fireball.x += fireball.vx;
    ctx.beginPath();
    ctx.arc(fireball.x, fireball.y, fireball.radius, 0, Math.PI * 2);
    ctx.fillStyle = fireball.color;
    ctx.shadowBlur = 18;
    ctx.shadowColor = fireball.color;
    ctx.fill();
    ctx.shadowBlur = 0;

    spawnExplosion(fireball.x, fireball.y, fireball.color, 2);

    const reached = fireball.vx > 0 ? fireball.x >= fireball.targetX : fireball.x <= fireball.targetX;
    if (reached) {
      spawnExplosion(fireball.targetX, fireball.y, fireball.color, 35);
      shakeFrames = 10;
      const cb = fireball.onHit;
      fireball = null;
      if (cb) cb();
    }
  }

  // Particles
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life--;
    ctx.fillStyle = p.color;
    ctx.globalAlpha = Math.max(0, p.life / 40);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  particles = particles.filter((p) => p.life > 0);

  ctx.restore();
  requestAnimationFrame(renderArena);
}
requestAnimationFrame(renderArena);

// Navigation & Controls
document.getElementById("sound-btn").addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  document.getElementById("sound-btn").textContent = state.soundOn ? "🔊" : "🔇";
});

document.getElementById("home-btn").addEventListener("click", goHome);
document.getElementById("modal-home-btn").addEventListener("click", goHome);

function goHome() {
  clearInterval(state.timerId);
  document.getElementById("end-modal").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("active");
  document.getElementById("home-screen").classList.add("active");
  document.getElementById("home-btn").classList.add("hidden");
}

document.querySelectorAll(".mode-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.mode = btn.dataset.mode;
    state.stage = 1;
    state.score = 0;
    state.combo = 1;
    state.usedQuestions = [];
    startStage();
  });
});

function startStage() {
  document.getElementById("home-screen").classList.remove("active");
  document.getElementById("game-screen").classList.add("active");
  document.getElementById("home-btn").classList.remove("hidden");
  document.getElementById("end-modal").classList.add("hidden");
  resizeCanvas();

  const boss = BOSSES[(state.stage - 1) % BOSSES.length];
  state.playerMaxHp = 100;
  state.playerHp = 100;
  state.bossMaxHp = boss.hp + Math.floor((state.stage - 1) / BOSSES.length) * 40;
  state.bossHp = state.bossMaxHp;

  document.getElementById("stage-num").textContent = state.stage;
  document.getElementById("boss-name").textContent = boss.name;
  updateHud();
  startPuzzleStep();
}

function updateHud() {
  document.getElementById("player-hp-fill").style.width = `${Math.max(0, (state.playerHp / state.playerMaxHp) * 100)}%`;
  document.getElementById("player-hp-text").textContent = `${Math.max(0, state.playerHp)} / ${state.playerMaxHp}`;
  document.getElementById("boss-hp-fill").style.width = `${Math.max(0, (state.bossHp / state.bossMaxHp) * 100)}%`;
  document.getElementById("boss-hp-text").textContent = `${Math.max(0, state.bossHp)} / ${state.bossMaxHp}`;
  document.getElementById("current-score").textContent = state.score;
  document.getElementById("combo-text").textContent = `Combo x${state.combo}`;
}

// STEP 1: MEMORY RUNE PUZZLE
function startPuzzleStep() {
  document.getElementById("puzzle-panel").classList.remove("hidden");
  document.getElementById("quiz-panel").classList.add("hidden");
  document.getElementById("turn-panel").classList.add("hidden");
  document.getElementById("battle-banner").textContent = "Step 1: Watch & Tap the Glowing Fire Runes!";

  const size = state.mode === "junior" ? 3 : 4;
  const targetCount = state.mode === "junior" ? 3 : state.mode === "explorer" ? 4 : 5;
  const totalTiles = size * size;

  const grid = document.getElementById("puzzle-grid");
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  grid.innerHTML = "";

  state.charge = 50;
  document.getElementById("charge-percent").textContent = "50%";

  // Pick unique target tiles
  const targets = new Set();
  while (targets.size < targetCount) {
    targets.add(Math.floor(Math.random() * totalTiles));
  }

  let found = 0;
  let locked = true;
  document.getElementById("puzzle-hint").textContent = "Memorize the glowing fire runes...";

  const tiles = [];
  for (let i = 0; i < totalTiles; i++) {
    const tile = document.createElement("button");
    tile.className = "rune-tile";
    tile.textContent = "🪨";
    if (targets.has(i)) {
      tile.classList.add("lit");
      tile.textContent = "🔥";
    }
    tile.addEventListener("click", () => {
      if (locked || tile.classList.contains("solved") || tile.classList.contains("wrong")) return;
      if (targets.has(i)) {
        tile.classList.add("solved");
        tile.textContent = "🔥";
        found++;
        state.charge = Math.min(100, 50 + Math.round((found / targetCount) * 50));
        document.getElementById("charge-percent").textContent = `${state.charge}%`;
        playTone(440 + found * 90, "triangle", 0.12);
        if (found === targetCount) {
          locked = true;
          setTimeout(startQuizStep, 450);
        }
      } else {
        tile.classList.add("wrong");
        tile.textContent = "💨";
        playTone(160, "sawtooth", 0.2);
        locked = true;
        setTimeout(startQuizStep, 550);
      }
    });
    grid.appendChild(tile);
    tiles.push(tile);
  }

  const previewMs = state.mode === "junior" ? 1600 : state.mode === "explorer" ? 1200 : 900;
  setTimeout(() => {
    tiles.forEach((t) => {
      t.classList.remove("lit");
      t.textContent = "🪨";
    });
    locked = false;
    document.getElementById("puzzle-hint").textContent = `Tap all ${targetCount} fire runes now!`;
  }, previewMs);
}

// STEP 2: KNOWLEDGE IGNITION
function startQuizStep() {
  document.getElementById("puzzle-panel").classList.add("hidden");
  document.getElementById("quiz-panel").classList.remove("hidden");
  document.getElementById("battle-banner").textContent = "Step 2: Answer to Ignite Fire Blast!";

  const pool = QUESTIONS.filter((q) => q.mode === state.mode && !state.usedQuestions.includes(q.q));
  const activePool = pool.length > 0 ? pool : QUESTIONS.filter((q) => q.mode === state.mode);
  const qObj = activePool[Math.floor(Math.random() * activePool.length)];
  state.usedQuestions.push(qObj.q);

  document.getElementById("question-text").textContent = qObj.q;
  const optsGrid = document.getElementById("options-grid");
  optsGrid.innerHTML = "";

  const maxTime = state.mode === "junior" ? 20 : state.mode === "explorer" ? 15 : 10;
  let timeLeft = maxTime;
  document.getElementById("quiz-timer").textContent = timeLeft;
  document.getElementById("timer-fill").style.width = "100%";

  let answered = false;
  clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("quiz-timer").textContent = Math.max(0, timeLeft);
    document.getElementById("timer-fill").style.width = `${(timeLeft / maxTime) * 100}%`;
    if (timeLeft <= 0 && !answered) {
      answered = true;
      clearInterval(state.timerId);
      resolveBattleTurn(false, qObj.ans);
    }
  }, 1000);

  qObj.opts.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      clearInterval(state.timerId);
      const isCorrect = idx === qObj.ans;
      btn.classList.add(isCorrect ? "correct" : "wrong");
      if (!isCorrect) {
        optsGrid.children[qObj.ans].classList.add("correct");
      }
      setTimeout(() => resolveBattleTurn(isCorrect), 600);
    });
    optsGrid.appendChild(btn);
  });
}

// STEP 3: FIRE BATTLE CLASH
function resolveBattleTurn(isCorrect) {
  document.getElementById("quiz-panel").classList.add("hidden");
  document.getElementById("turn-panel").classList.remove("hidden");
  document.getElementById("next-turn-btn").classList.add("hidden");

  const mult = state.mode === "junior" ? 1 : state.mode === "explorer" ? 1.2 : 1.5;
  let dmg = 0;

  if (isCorrect) {
    dmg = Math.round((state.charge * 0.45) * state.combo * 0.6 + 20);
    state.score += Math.round(dmg * 10 * mult);
    state.combo = Math.min(5, state.combo + 1);
    playTone(580, "square", 0.25);
    document.getElementById("battle-banner").textContent = `🔥 SUPER FIRE BLAST! (-${dmg} HP)`;
  } else {
    dmg = Math.round(state.charge * 0.2);
    state.combo = 1;
    playTone(220, "sawtooth", 0.25);
    document.getElementById("battle-banner").textContent = `✨ Spark Attack (-${dmg} HP) — Keep going!`;
  }

  launchProjectile(true, isCorrect, () => {
    state.bossHp = Math.max(0, state.bossHp - dmg);
    updateHud();

    if (state.bossHp <= 0) {
      handleStageWin();
      return;
    }

    // Boss Counter-Attack (reduced if player answered correctly!)
    const boss = BOSSES[(state.stage - 1) % BOSSES.length];
    const bossDmg = isCorrect ? Math.round(boss.atk * 0.4) : boss.atk;

    setTimeout(() => {
      launchProjectile(false, false, () => {
        state.playerHp = Math.max(0, state.playerHp - bossDmg);
        updateHud();

        if (state.playerHp <= 0) {
          handleGameOver();
          return;
        }

        document.getElementById("turn-title").textContent = isCorrect
          ? `🔥 Super Blast Dealt ${dmg} DMG!`
          : `✨ Spark Attack Dealt ${dmg} DMG!`;
        document.getElementById("turn-desc").textContent = isCorrect
          ? `Knowledge Shield blocked most of ${boss.name}'s attack (-${bossDmg} HP).`
          : `${boss.name} struck back for ${bossDmg} HP. Answer right to raise your Fire Shield!`;
        document.getElementById("next-turn-btn").classList.remove("hidden");
      });
    }, 400);
  });
}

document.getElementById("next-turn-btn").addEventListener("click", startPuzzleStep);

function handleStageWin() {
  playTone(720, "triangle", 0.35);
  saveProgress();
  document.getElementById("end-emoji").textContent = "🏆";
  document.getElementById("end-title").textContent = `Stage ${state.stage} Cleared!`;
  document.getElementById("end-summary").textContent = `Total Score: ${state.score} • Combo: x${state.combo}`;
  const btn = document.getElementById("modal-primary-btn");
  btn.textContent = "Battle Next Boss 🔥";
  btn.onclick = () => {
    state.stage++;
    startStage();
  };
  document.getElementById("end-modal").classList.remove("hidden");
}

function handleGameOver() {
  playTone(140, "sawtooth", 0.4);
  saveProgress();
  document.getElementById("end-emoji").textContent = "💫";
  document.getElementById("end-title").textContent = "Good Effort!";
  document.getElementById("end-summary").textContent = `You reached Stage ${state.stage} with ${state.score} points!`;
  const btn = document.getElementById("modal-primary-btn");
  btn.textContent = "Play Again 🔄";
  btn.onclick = () => {
    state.stage = 1;
    state.score = 0;
    state.combo = 1;
    startStage();
  };
  document.getElementById("end-modal").classList.remove("hidden");
}

function saveProgress() {
  const prev = JSON.parse(localStorage.getItem("blazequest_save") || '{"bestScore":0,"maxStage":1}');
  const updated = {
    bestScore: Math.max(prev.bestScore, state.score),
    maxStage: Math.max(prev.maxStage, state.stage)
  };
  localStorage.setItem("blazequest_save", JSON.stringify(updated));
  document.getElementById("best-score").textContent = updated.bestScore;
  document.getElementById("max-stage").textContent = updated.maxStage;
}

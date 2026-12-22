// Heroes & Perks
const HEROES = [
  { id: "mage", name: "Ember Mage", avatar: "🧙‍♂️", cost: 0, perk: "Balanced Fire • +10% Charge", dmgMult: 1.0, healOnCrit: 0 },
  { id: "phoenix", name: "Phoenix Knight", avatar: "🦅", cost: 120, perk: "Heals +12 HP on Super Blast", dmgMult: 1.15, healOnCrit: 12 },
  { id: "dragon", name: "Dragon Lord", avatar: "🐉", cost: 300, perk: "1.4× Mega Fire Damage", dmgMult: 1.4, healOnCrit: 5 }
];

// Achievements
const ACHIEVEMENTS = [
  { id: "first_win", icon: "🏅", title: "First Boss Slain" },
  { id: "combo_4", icon: "⚡", title: "4× Knowledge Streak" },
  { id: "full_charge", icon: "🔥", title: "100% Pure Charge" },
  { id: "hero_unlock", icon: "🐉", title: "Hero Collector" }
];

// Expanded Offline Question Bank (45 Questions across 3 Modes)
const QUESTIONS = [
  // JUNIOR (Ages 6-12)
  { mode: "junior", cat: "Space", q: "Which planet is known as the Red Planet?", opts: ["Venus", "Mars", "Jupiter", "Saturn"], ans: 1 },
  { mode: "junior", cat: "Animals", q: "How many legs does a spider have?", opts: ["6", "8", "10", "4"], ans: 1 },
  { mode: "junior", cat: "Nature", q: "What do plants need from sunlight to make food?", opts: ["Energy", "Snow", "Sand", "Smoke"], ans: 0 },
  { mode: "junior", cat: "Animals", q: "Which is the largest land animal on Earth?", opts: ["Lion", "Giraffe", "African Elephant", "Rhino"], ans: 2 },
  { mode: "junior", cat: "Science", q: "What freezes to become ice?", opts: ["Milk", "Water", "Oil", "Juice"], ans: 1 },
  { mode: "junior", cat: "India GK", q: "Which bird is the national bird of India?", opts: ["Parrot", "Peacock", "Eagle", "Swan"], ans: 1 },
  { mode: "junior", cat: "Nature", q: "How many colors are in a rainbow?", opts: ["5", "6", "7", "8"], ans: 2 },
  { mode: "junior", cat: "Body", q: "What gas do humans breathe in to stay alive?", opts: ["Oxygen", "Helium", "Carbon", "Neon"], ans: 0 },
  { mode: "junior", cat: "Math", q: "Which shape has 3 sides?", opts: ["Square", "Circle", "Triangle", "Rectangle"], ans: 2 },
  { mode: "junior", cat: "Animals", q: "What is the baby of a frog called?", opts: ["Kitten", "Tadpole", "Cub", "Calf"], ans: 1 },
  { mode: "junior", cat: "Space", q: "What is the closest star to Earth?", opts: ["Moon", "The Sun", "Polaris", "Mars"], ans: 1 },
  { mode: "junior", cat: "India GK", q: "Which festival is called the Festival of Lights?", opts: ["Holi", "Diwali", "Pongal", "Onam"], ans: 1 },
  { mode: "junior", cat: "Math", q: "What is 7 × 8?", opts: ["54", "56", "64", "48"], ans: 1 },
  { mode: "junior", cat: "Animals", q: "Which animal is known as the Ship of the Desert?", opts: ["Horse", "Camel", "Elephant", "Donkey"], ans: 1 },
  { mode: "junior", cat: "Food", q: "Which fruit keeps the doctor away if eaten daily?", opts: ["Banana", "Apple", "Grapes", "Mango"], ans: 1 },

  // EXPLORER (Teens & Adults)
  { mode: "explorer", cat: "Space", q: "Which Indian mission landed near the Moon's south pole?", opts: ["Mangalyaan", "Chandrayaan-3", "Aditya-L1", "Gaganyaan"], ans: 1 },
  { mode: "explorer", cat: "Chemistry", q: "What is the chemical symbol for Gold?", opts: ["Go", "Gd", "Au", "Ag"], ans: 2 },
  { mode: "explorer", cat: "Biology", q: "Which organ in the human body pumps blood?", opts: ["Lungs", "Brain", "Heart", "Liver"], ans: 2 },
  { mode: "explorer", cat: "Geography", q: "Which is the longest river in the world?", opts: ["Amazon", "Nile", "Ganga", "Yangtze"], ans: 1 },
  { mode: "explorer", cat: "Science", q: "What is the hardest natural substance on Earth?", opts: ["Iron", "Diamond", "Quartz", "Granite"], ans: 1 },
  { mode: "explorer", cat: "Geography", q: "How many continents are there on Earth?", opts: ["5", "6", "7", "8"], ans: 2 },
  { mode: "explorer", cat: "Health", q: "Which vitamin do we get mainly from sunlight?", opts: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], ans: 3 },
  { mode: "explorer", cat: "Physics", q: "What is the speed of light approximately?", opts: ["300,000 km/s", "150,000 km/s", "3,000 km/s", "30,000 km/s"], ans: 0 },
  { mode: "explorer", cat: "Space", q: "Which planet has the most prominent ring system?", opts: ["Mars", "Uranus", "Saturn", "Neptune"], ans: 2 },
  { mode: "explorer", cat: "Inventions", q: "Who invented the telephone?", opts: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Isaac Newton"], ans: 1 },
  { mode: "explorer", cat: "India GK", q: "Which city is known as the Pearl City of India?", opts: ["Jaipur", "Hyderabad", "Mumbai", "Kochi"], ans: 1 },
  { mode: "explorer", cat: "Tech", q: "What does CPU stand for in a computer?", opts: ["Central Processing Unit", "Core Power Unit", "Computer Program Utility", "Central Panel Unit"], ans: 0 },
  { mode: "explorer", cat: "Geography", q: "Which is the largest ocean on Earth?", opts: ["Atlantic", "Indian", "Arctic", "Pacific"], ans: 3 },
  { mode: "explorer", cat: "Science", q: "Which gas do plants absorb from the air?", opts: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], ans: 2 },
  { mode: "explorer", cat: "History", q: "Who is known as the Missile Man of India?", opts: ["C.V. Raman", "Homi Bhabha", "Dr. A.P.J. Abdul Kalam", "Vikram Sarabhai"], ans: 2 },

  // MASTER (Brainiacs & Seniors)
  { mode: "master", cat: "Chemistry", q: "Which element has the atomic number 1?", opts: ["Helium", "Oxygen", "Hydrogen", "Carbon"], ans: 2 },
  { mode: "master", cat: "Biology", q: "What is the powerhouse of a biological cell?", opts: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"], ans: 2 },
  { mode: "master", cat: "Space", q: "In which year did India launch its first satellite, Aryabhata?", opts: ["1969", "1975", "1984", "1991"], ans: 1 },
  { mode: "master", cat: "Earth", q: "Which atmospheric layer contains the ozone layer?", opts: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], ans: 1 },
  { mode: "master", cat: "Physics", q: "What is the SI unit of electrical resistance?", opts: ["Volt", "Ampere", "Ohm", "Watt"], ans: 2 },
  { mode: "master", cat: "Math History", q: "Which Indian mathematician formalized zero as a number?", opts: ["Brahmagupta", "Bhaskara II", "Panini", "Charaka"], ans: 0 },
  { mode: "master", cat: "Chemistry", q: "Which metal remains liquid at room temperature?", opts: ["Gallium", "Mercury", "Sodium", "Lead"], ans: 1 },
  { mode: "master", cat: "Biology", q: "What is the rarest human blood type?", opts: ["O-negative", "B-negative", "AB-negative", "A-positive"], ans: 2 },
  { mode: "master", cat: "Physics", q: "Which phenomenon causes the sky to appear blue?", opts: ["Refraction", "Rayleigh Scattering", "Diffraction", "Reflection"], ans: 1 },
  { mode: "master", cat: "Anatomy", q: "How many bones are in an adult human body?", opts: ["196", "206", "216", "226"], ans: 1 },
  { mode: "master", cat: "Physics", q: "Who discovered the law of gravity?", opts: ["Albert Einstein", "Galileo Galilei", "Isaac Newton", "Stephen Hawking"], ans: 2 },
  { mode: "master", cat: "Logic", q: "If 3 cats catch 3 mice in 3 minutes, how long for 100 cats to catch 100 mice?", opts: ["100 mins", "3 mins", "30 mins", "1 min"], ans: 1 },
  { mode: "master", cat: "World GK", q: "Which country is known as the Land of the Rising Sun?", opts: ["China", "South Korea", "Japan", "Thailand"], ans: 2 },
  { mode: "master", cat: "Science", q: "What is the pH value of pure neutral water?", opts: ["5", "7", "9", "11"], ans: 1 },
  { mode: "master", cat: "History", q: "Who was the first Indian to win a Nobel Prize?", opts: ["C.V. Raman", "Rabindranath Tagore", "Amartya Sen", "Mother Teresa"], ans: 1 }
];

const BOSSES = [
  { name: "Shadow Imp 👾", hp: 95, atk: 14, color: "#a855f7" },
  { name: "Frost Golem ❄️", hp: 130, atk: 18, color: "#38bdf8" },
  { name: "Iron Knight 🛡️", hp: 165, atk: 22, color: "#94a3b8" },
  { name: "Storm Wyvern 🐲", hp: 200, atk: 26, color: "#facc15" },
  { name: "Inferno Titan 👹", hp: 245, atk: 30, color: "#ef4444" }
];

// Persistent Profile
let profile = JSON.parse(localStorage.getItem("blazequest_v2") || "null") || {
  bestScore: 0,
  maxStage: 1,
  gems: 0,
  selectedHero: "mage",
  unlockedHeroes: ["mage"],
  achievements: [],
  streak: 1,
  lastPlayDate: new Date().toDateString()
};

// Update daily streak
const today = new Date().toDateString();
if (profile.lastPlayDate !== today) {
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  profile.streak = profile.lastPlayDate === yesterday ? profile.streak + 1 : 1;
  profile.lastPlayDate = today;
  saveProfile();
}

function saveProfile() {
  localStorage.setItem("blazequest_v2", JSON.stringify(profile));
  document.getElementById("best-score").textContent = profile.bestScore;
  document.getElementById("max-stage").textContent = profile.maxStage;
  document.getElementById("gems-display").textContent = profile.gems;
  document.getElementById("streak-days").textContent = profile.streak;
}

function unlockAchievement(id) {
  if (!profile.achievements.includes(id)) {
    profile.achievements.push(id);
    saveProfile();
    renderAchievements();
  }
}

// Game Session State
let state = {
  mode: "explorer",
  stage: 1,
  turnCount: 0,
  score: 0,
  combo: 1,
  playerHp: 100,
  playerMaxHp: 100,
  bossHp: 100,
  bossMaxHp: 100,
  charge: 50,
  soundOn: true,
  usedQuestions: [],
  timerId: null,
  overdriveActive: false,
  puUsed: { heal: false, hint: false, overdrive: false },
  currentQuestion: null
};

// Register Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then(() => {
    document.getElementById("offline-badge").classList.remove("hidden");
  }).catch(() => {});
}

// Web Audio Sound Synthesizer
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

// Background Ambient Embers
const bgCanvas = document.getElementById("bg-embers");
const bgCtx = bgCanvas.getContext("2d");
let bgEmbers = Array.from({ length: 24 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: 1 + Math.random() * 2.5,
  vy: -0.3 - Math.random() * 0.7
}));

function animateBgEmbers() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  bgEmbers.forEach((e) => {
    e.y += e.vy;
    if (e.y < 0) {
      e.y = bgCanvas.height;
      e.x = Math.random() * bgCanvas.width;
    }
    bgCtx.fillStyle = "rgba(255, 130, 0, 0.28)";
    bgCtx.beginPath();
    bgCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    bgCtx.fill();
  });
  requestAnimationFrame(animateBgEmbers);
}
animateBgEmbers();

// Render Heroes & Achievements on Home
function renderHeroes() {
  const container = document.getElementById("hero-selector");
  container.innerHTML = "";
  HEROES.forEach((h) => {
    const unlocked = profile.unlockedHeroes.includes(h.id);
    const selected = profile.selectedHero === h.id;
    const card = document.createElement("button");
    card.className = `hero-tile ${selected ? "selected" : ""} ${!unlocked ? "locked" : ""}`;
    card.innerHTML = `
      <div class="hero-emoji">${h.avatar}</div>
      <h4>${h.name}</h4>
      <div class="hero-perk">${h.perk}</div>
      <span class="hero-cost">${selected ? "✓ Equipped" : unlocked ? "Select" : `💎 ${h.cost}`}</span>
    `;
    card.addEventListener("click", () => {
      if (unlocked) {
        profile.selectedHero = h.id;
        playTone(520, "triangle", 0.12);
        saveProfile();
        renderHeroes();
      } else if (profile.gems >= h.cost) {
        profile.gems -= h.cost;
        profile.unlockedHeroes.push(h.id);
        profile.selectedHero = h.id;
        playTone(760, "triangle", 0.25);
        unlockAchievement("hero_unlock");
        saveProfile();
        renderHeroes();
      } else {
        playTone(180, "sawtooth", 0.15);
        alert(`Earn ${h.cost - profile.gems} more Fire Gems in battle to unlock ${h.name}!`);
      }
    });
    container.appendChild(card);
  });
}

function renderAchievements() {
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
renderAchievements();

// Battle Arena Canvas
const canvas = document.getElementById("battle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let floatingTexts = [];
let fireball = null;
let shakeFrames = 0;

function resizeCanvas() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}
window.addEventListener("resize", resizeCanvas);

function spawnExplosion(x, y, color, count = 30) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 25 + Math.random() * 22,
      color
    });
  }
}

function spawnFloatingText(x, y, text, color) {
  floatingTexts.push({ x, y, text, color, life: 45 });
}

function launchProjectile(fromLeft, isSuper, onHit) {
  const startX = fromLeft ? 65 : canvas.width - 65;
  const targetX = fromLeft ? canvas.width - 65 : 65;
  const y = canvas.height * 0.55;
  fireball = {
    x: startX,
    targetX,
    y,
    vx: fromLeft ? (isSuper ? 12 : 7.5) : -8.5,
    radius: fromLeft ? (isSuper ? 19 : 11) : 13,
    color: fromLeft ? (isSuper ? "#ff5500" : "#fbbf24") : "#a855f7",
    onHit
  };
}

function renderArena() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  if (shakeFrames > 0) {
    ctx.translate((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9);
    shakeFrames--;
  }

  // Arena Floor Glow
  ctx.fillStyle = "rgba(255, 115, 0, 0.14)";
  ctx.fillRect(0, canvas.height - 26, canvas.width, 26);

  // Avatars
  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  ctx.font = "42px serif";
  ctx.textAlign = "center";
  ctx.fillText(hero.avatar, 58, canvas.height * 0.65);

  const boss = BOSSES[(state.stage - 1) % BOSSES.length];
  ctx.fillText(boss.name.split(" ").pop(), canvas.width - 58, canvas.height * 0.65);

  // Fireball
  if (fireball) {
    fireball.x += fireball.vx;
    ctx.beginPath();
    ctx.arc(fireball.x, fireball.y, fireball.radius, 0, Math.PI * 2);
    ctx.fillStyle = fireball.color;
    ctx.shadowBlur = 20;
    ctx.shadowColor = fireball.color;
    ctx.fill();
    ctx.shadowBlur = 0;
    spawnExplosion(fireball.x, fireball.y, fireball.color, 2);

    const reached = fireball.vx > 0 ? fireball.x >= fireball.targetX : fireball.x <= fireball.targetX;
    if (reached) {
      spawnExplosion(fireball.targetX, fireball.y, fireball.color, 38);
      shakeFrames = 11;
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
    ctx.globalAlpha = Math.max(0, p.life / 42);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  particles = particles.filter((p) => p.life > 0);

  // Floating Damage Numbers
  floatingTexts.forEach((ft) => {
    ft.y -= 0.9;
    ft.life--;
    ctx.font = "bold 16px sans-serif";
    ctx.fillStyle = ft.color;
    ctx.globalAlpha = Math.max(0, ft.life / 45);
    ctx.fillText(ft.text, ft.x, ft.y);
  });
  ctx.globalAlpha = 1;
  floatingTexts = floatingTexts.filter((ft) => ft.life > 0);

  ctx.restore();
  requestAnimationFrame(renderArena);
}
requestAnimationFrame(renderArena);

// Controls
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
  renderHeroes();
  renderAchievements();
}

// Power-up Buttons
document.getElementById("pu-heal").addEventListener("click", () => {
  if (state.puUsed.heal) return;
  state.puUsed.heal = true;
  document.getElementById("pu-heal").disabled = true;
  state.playerHp = Math.min(state.playerMaxHp, state.playerHp + 35);
  spawnFloatingText(65, 65, "+35 HP!", "#4ade80");
  playTone(620, "sine", 0.2);
  updateHud();
});

document.getElementById("pu-hint").addEventListener("click", () => {
  if (state.puUsed.hint || document.getElementById("quiz-panel").classList.contains("hidden")) return;
  state.puUsed.hint = true;
  document.getElementById("pu-hint").disabled = true;
  const optsGrid = document.getElementById("options-grid");
  let removed = 0;
  Array.from(optsGrid.children).forEach((btn, idx) => {
    if (idx !== state.currentQuestion.ans && removed < 2) {
      btn.style.visibility = "hidden";
      removed++;
    }
  });
  playTone(540, "triangle", 0.15);
});

document.getElementById("pu-overdrive").addEventListener("click", () => {
  if (state.puUsed.overdrive) return;
  state.puUsed.overdrive = true;
  state.overdriveActive = true;
  const btn = document.getElementById("pu-overdrive");
  btn.disabled = true;
  btn.classList.add("active-glow");
  playTone(700, "square", 0.2);
});

// Start Game Mode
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

  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  document.getElementById("hero-avatar").textContent = hero.avatar;

  const boss = BOSSES[(state.stage - 1) % BOSSES.length];
  state.playerMaxHp = 100;
  state.playerHp = 100;
  state.bossMaxHp = boss.hp + Math.floor((state.stage - 1) / BOSSES.length) * 45;
  state.bossHp = state.bossMaxHp;
  state.turnCount = 0;
  state.overdriveActive = false;
  state.puUsed = { heal: false, hint: false, overdrive: false };

  ["pu-heal", "pu-hint", "pu-overdrive"].forEach((id) => {
    const b = document.getElementById(id);
    b.disabled = false;
    b.classList.remove("active-glow");
  });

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

// STEP 1: 3 ROTATING MINI-PUZZLES
function startPuzzleStep() {
  document.getElementById("puzzle-panel").classList.remove("hidden");
  document.getElementById("quiz-panel").classList.add("hidden");
  document.getElementById("turn-panel").classList.add("hidden");

  const puzzleTypes = ["memory", "ascending", "math_target"];
  const pType = puzzleTypes[state.turnCount % puzzleTypes.length];
  state.turnCount++;

  const size = state.mode === "junior" ? 3 : 4;
  const totalTiles = size * size;
  const grid = document.getElementById("puzzle-grid");
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  grid.innerHTML = "";

  state.charge = profile.selectedHero === "mage" ? 55 : 50;
  document.getElementById("charge-percent").textContent = `${state.charge}%`;

  // PUZZLE A: FIRE RUNE MEMORY
  if (pType === "memory") {
    const targetCount = state.mode === "junior" ? 3 : state.mode === "explorer" ? 4 : 5;
    document.getElementById("puzzle-title").textContent = "🧩 Puzzle 1: Fire Rune Memory";
    document.getElementById("battle-banner").textContent = "Memorize the Glowing Runes!";
    document.getElementById("puzzle-hint").textContent = "Watch closely...";

    const targets = new Set();
    while (targets.size < targetCount) targets.add(Math.floor(Math.random() * totalTiles));

    let found = 0;
    let locked = true;
    const tiles = [];

    for (let i = 0; i < totalTiles; i++) {
      const tile = document.createElement("button");
      tile.className = "rune-tile";
      tile.textContent = targets.has(i) ? "🔥" : "🪨";
      if (targets.has(i)) tile.classList.add("lit");

      tile.addEventListener("click", () => {
        if (locked || tile.classList.contains("solved") || tile.classList.contains("wrong")) return;
        if (targets.has(i)) {
          tile.classList.add("solved");
          tile.textContent = "🔥";
          found++;
          state.charge = Math.min(100, 50 + Math.round((found / targetCount) * 50));
          document.getElementById("charge-percent").textContent = `${state.charge}%`;
          playTone(440 + found * 80, "triangle", 0.12);
          if (found === targetCount) {
            locked = true;
            unlockAchievement("full_charge");
            setTimeout(startQuizStep, 400);
          }
        } else {
          tile.classList.add("wrong");
          tile.textContent = "💨";
          playTone(170, "sawtooth", 0.2);
          locked = true;
          setTimeout(startQuizStep, 450);
        }
      });
      grid.appendChild(tile);
      tiles.push(tile);
    }

    const previewMs = state.mode === "junior" ? 1600 : state.mode === "explorer" ? 1200 : 950;
    setTimeout(() => {
      tiles.forEach((t) => {
        t.classList.remove("lit");
        t.textContent = "🪨";
      });
      locked = false;
      document.getElementById("puzzle-hint").textContent = `Tap all ${targetCount} hidden fire runes!`;
    }, previewMs);
  }

  // PUZZLE B: FLAME NUMBER SEQUENCE (1 -> N)
  else if (pType === "ascending") {
    const count = state.mode === "junior" ? 4 : state.mode === "explorer" ? 5 : 6;
    document.getElementById("puzzle-title").textContent = "🔢 Puzzle 2: Flame Sequence";
    document.getElementById("battle-banner").textContent = `Tap Numbers 1 to ${count} in Order!`;
    document.getElementById("puzzle-hint").textContent = `Tap 1 → ${count} in ascending order to charge 100%!`;

    const positions = Array.from({ length: totalTiles }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, count);
    let nextExpected = 1;

    for (let i = 0; i < totalTiles; i++) {
      const tile = document.createElement("button");
      tile.className = "rune-tile";
      const numIdx = positions.indexOf(i);
      if (numIdx !== -1) {
        const val = numIdx + 1;
        tile.textContent = val;
        tile.classList.add("lit");
        tile.addEventListener("click", () => {
          if (tile.classList.contains("solved")) return;
          if (val === nextExpected) {
            tile.classList.remove("lit");
            tile.classList.add("solved");
            state.charge = Math.min(100, 50 + Math.round((nextExpected / count) * 50));
            document.getElementById("charge-percent").textContent = `${state.charge}%`;
            playTone(460 + nextExpected * 75, "triangle", 0.12);
            nextExpected++;
            if (nextExpected > count) {
              unlockAchievement("full_charge");
              setTimeout(startQuizStep, 350);
            }
          } else {
            tile.classList.add("wrong");
            playTone(170, "sawtooth", 0.2);
            setTimeout(startQuizStep, 400);
          }
        });
      } else {
        tile.textContent = "🪨";
      }
      grid.appendChild(tile);
    }
  }

  // PUZZLE C: SOLAR SUM LOCK
  else {
    const targetSum = state.mode === "junior" ? 7 + Math.floor(Math.random() * 5) : 11 + Math.floor(Math.random() * 7);
    document.getElementById("puzzle-title").textContent = `➕ Puzzle 3: Solar Sum = ${targetSum}`;
    document.getElementById("battle-banner").textContent = `Tap 2 Numbers That Add Up to ${targetSum}!`;
    document.getElementById("puzzle-hint").textContent = `Select any two flame numbers whose sum equals ${targetSum}.`;

    const a = Math.max(1, Math.min(9, Math.floor(targetSum / 2)));
    const b = targetSum - a;
    const nums = [a, b];
    while (nums.length < totalTiles) {
      nums.push(1 + Math.floor(Math.random() * 9));
    }
    nums.sort(() => Math.random() - 0.5);

    let firstPick = null;
    nums.forEach((n) => {
      const tile = document.createElement("button");
      tile.className = "rune-tile lit";
      tile.textContent = n;
      tile.addEventListener("click", () => {
        if (tile.classList.contains("solved")) return;
        if (!firstPick) {
          firstPick = { tile, val: n };
          tile.classList.add("solved");
          playTone(480, "triangle", 0.1);
        } else if (firstPick.tile !== tile) {
          if (firstPick.val + n === targetSum) {
            tile.classList.add("solved");
            state.charge = 100;
            document.getElementById("charge-percent").textContent = "100%";
            playTone(720, "triangle", 0.2);
            unlockAchievement("full_charge");
            setTimeout(startQuizStep, 400);
          } else {
            tile.classList.add("wrong");
            playTone(170, "sawtooth", 0.2);
            setTimeout(startQuizStep, 450);
          }
        }
      });
      grid.appendChild(tile);
    });
  }
}

// STEP 2: KNOWLEDGE IGNITION
function startQuizStep() {
  document.getElementById("puzzle-panel").classList.add("hidden");
  document.getElementById("quiz-panel").classList.remove("hidden");
  document.getElementById("battle-banner").textContent = "Step 2: Answer Fast to Unleash Fire!";

  const pool = QUESTIONS.filter((q) => q.mode === state.mode && !state.usedQuestions.includes(q.q));
  const activePool = pool.length > 0 ? pool : QUESTIONS.filter((q) => q.mode === state.mode);
  const qObj = activePool[Math.floor(Math.random() * activePool.length)];
  state.usedQuestions.push(qObj.q);
  state.currentQuestion = qObj;

  document.getElementById("question-cat").textContent = qObj.cat;
  document.getElementById("question-text").textContent = qObj.q;

  const optsGrid = document.getElementById("options-grid");
  optsGrid.innerHTML = "";

  const maxTime = state.mode === "junior" ? 20 : state.mode === "explorer" ? 15 : 12;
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
      resolveBattleTurn(false);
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
      setTimeout(() => resolveBattleTurn(isCorrect), 550);
    });
    optsGrid.appendChild(btn);
  });
}

// STEP 3: FIRE BATTLE CLASH
function resolveBattleTurn(isCorrect) {
  document.getElementById("quiz-panel").classList.add("hidden");
  document.getElementById("turn-panel").classList.remove("hidden");
  document.getElementById("next-turn-btn").classList.add("hidden");

  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  const modeMult = state.mode === "junior" ? 1 : state.mode === "explorer" ? 1.25 : 1.5;
  const overdriveMult = state.overdriveActive ? 2 : 1;
  state.overdriveActive = false;

  let dmg = 0;
  let healed = 0;

  if (isCorrect) {
    dmg = Math.round(((state.charge * 0.45) * (1 + (state.combo - 1) * 0.25) + 20) * hero.dmgMult * overdriveMult);
    state.score += Math.round(dmg * 10 * modeMult);
    state.combo = Math.min(5, state.combo + 1);
    if (state.combo >= 4) unlockAchievement("combo_4");

    if (hero.healOnCrit > 0) {
      healed = hero.healOnCrit;
      state.playerHp = Math.min(state.playerMaxHp, state.playerHp + healed);
    }
    playTone(600, "square", 0.25);
    document.getElementById("battle-banner").textContent = `🔥 SUPER FIRE BLAST! (-${dmg} HP)`;
  } else {
    dmg = Math.round(state.charge * 0.22 * overdriveMult);
    state.combo = 1;
    playTone(220, "sawtooth", 0.25);
    document.getElementById("battle-banner").textContent = `✨ Spark Attack (-${dmg} HP) — Keep fighting!`;
  }

  launchProjectile(true, isCorrect, () => {
    state.bossHp = Math.max(0, state.bossHp - dmg);
    spawnFloatingText(canvas.width - 65, 55, `-${dmg}${isCorrect ? " CRIT!" : ""}`, "#fbbf24");
    if (healed > 0) spawnFloatingText(65, 55, `+${healed} HP`, "#4ade80");
    updateHud();

    if (state.bossHp <= 0) {
      handleStageWin();
      return;
    }

    // Boss Counter-Attack
    const boss = BOSSES[(state.stage - 1) % BOSSES.length];
    const bossDmg = isCorrect ? Math.round(boss.atk * 0.35) : boss.atk;

    setTimeout(() => {
      launchProjectile(false, false, () => {
        state.playerHp = Math.max(0, state.playerHp - bossDmg);
        spawnFloatingText(65, 65, `-${bossDmg}`, "#f87171");
        updateHud();

        if (state.playerHp <= 0) {
          handleGameOver();
          return;
        }

        document.getElementById("turn-title").textContent = isCorrect
          ? `🔥 Super Blast Dealt ${dmg} DMG!${healed ? ` (+${healed} Hero Heal)` : ""}`
          : `✨ Spark Attack Dealt ${dmg} DMG!`;
        document.getElementById("turn-desc").textContent = isCorrect
          ? `Knowledge Shield blocked 65% of ${boss.name}'s strike (-${bossDmg} HP).`
          : `${boss.name} hit for ${bossDmg} HP. Answer right to activate your Fire Shield!`;
        document.getElementById("next-turn-btn").classList.remove("hidden");
      });
    }, 380);
  });
}

document.getElementById("next-turn-btn").addEventListener("click", startPuzzleStep);

function handleStageWin() {
  playTone(760, "triangle", 0.35);
  unlockAchievement("first_win");
  const modeBonus = state.mode === "master" ? 1.5 : state.mode === "explorer" ? 1.2 : 1;
  const gemsEarned = Math.round((25 + state.stage * 10) * modeBonus);

  profile.gems += gemsEarned;
  profile.bestScore = Math.max(profile.bestScore, state.score);
  profile.maxStage = Math.max(profile.maxStage, state.stage + 1);
  saveProfile();

  document.getElementById("end-emoji").textContent = "🏆";
  document.getElementById("end-title").textContent = `Stage ${state.stage} Cleared!`;
  document.getElementById("end-summary").textContent = `Score: ${state.score} • Max Combo: x${state.combo}`;
  document.getElementById("end-gems").textContent = `+${gemsEarned} 💎 Fire Gems Earned!`;

  const btn = document.getElementById("modal-primary-btn");
  btn.textContent = "Battle Next Boss 🔥";
  btn.onclick = () => {
    state.stage++;
    startStage();
  };
  document.getElementById("end-modal").classList.remove("hidden");
}

function handleGameOver() {
  playTone(150, "sawtooth", 0.4);
  const gemsEarned = Math.max(5, Math.round(state.score / 250));
  profile.gems += gemsEarned;
  profile.bestScore = Math.max(profile.bestScore, state.score);
  saveProfile();

  document.getElementById("end-emoji").textContent = "💫";
  document.getElementById("end-title").textContent = "Valiant Effort!";
  document.getElementById("end-summary").textContent = `Reached Stage ${state.stage} with ${state.score} points!`;
  document.getElementById("end-gems").textContent = `+${gemsEarned} 💎 Participation Gems Earned!`;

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

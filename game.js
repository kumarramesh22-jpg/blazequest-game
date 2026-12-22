// Heroes & Combat Stats
const HEROES = [
  { id: "mage", name: "Ember Mage", avatar: "🧙‍♂️", cost: 0, perk: "Fast Fireballs • Balanced", baseDmg: 10 },
  { id: "phoenix", name: "Phoenix Knight", avatar: "🦅", cost: 120, perk: "Burn Over Time + Heals", baseDmg: 13 },
  { id: "dragon", name: "Dragon Lord", avatar: "🐉", cost: 300, perk: "1.5× Dragon Inferno", baseDmg: 16 }
];

// Bilingual Offline Question Bank (English + Telugu)
const QUESTIONS = [
  { mode: "junior", cat: "Space", q: "Which planet is known as the Red Planet?", te_q: "అరుణ గ్రహం (Red Planet) అని ఏ గ్రహాన్ని పిలుస్తారు?", opts: ["Venus", "Mars", "Jupiter", "Saturn"], te_opts: ["శుక్రుడు", "అంగారకుడు (Mars)", "బృహస్పతి", "శని"], ans: 1 },
  { mode: "junior", cat: "Animals", q: "How many legs does a spider have?", te_q: "సాలీడుకు ఎన్ని కాళ్లు ఉంటాయి?", opts: ["6", "8", "10", "4"], te_opts: ["6", "8", "10", "4"], ans: 1 },
  { mode: "junior", cat: "India GK", q: "Which bird is the national bird of India?", te_q: "భారతదేశ జాతీయ పక్షి ఏది?", opts: ["Parrot", "Peacock", "Eagle", "Swan"], te_opts: ["చిలుక", "నెమలి", "గద్ద", "హంస"], ans: 1 },
  { mode: "junior", cat: "Nature", q: "How many colors are in a rainbow?", te_q: "ఇంద్రధనస్సులో ఎన్ని రంగులు ఉంటాయి?", opts: ["5", "6", "7", "8"], te_opts: ["5", "6", "7", "8"], ans: 2 },
  { mode: "junior", cat: "Math", q: "What is 7 × 8?", te_q: "7 × 8 ఎంత?", opts: ["54", "56", "64", "48"], te_opts: ["54", "56", "64", "48"], ans: 1 },
  { mode: "junior", cat: "Space", q: "What is the closest star to Earth?", te_q: "భూమికి అత్యంత దగ్గరగా ఉన్న నక్షత్రం ఏది?", opts: ["Moon", "The Sun", "Polaris", "Mars"], te_opts: ["చంద్రుడు", "సూర్యుడు", "ధ్రువ నక్షత్రం", "అంగారకుడు"], ans: 1 },

  { mode: "explorer", cat: "Space", q: "Which Indian mission landed near the Moon's south pole?", te_q: "చంద్రుని దక్షిణ ధ్రువం వద్ద దిగిన భారత అంతరిక్ష నౌక ఏది?", opts: ["Mangalyaan", "Chandrayaan-3", "Aditya-L1", "Gaganyaan"], te_opts: ["మంగళయాన్", "చంద్రయాన్-3", "ఆదిత్య-L1", "గగన్‌యాన్"], ans: 1 },
  { mode: "explorer", cat: "Telangana GK", q: "Which historic temple is located in Hanamkonda/Warangal?", te_q: "హనుమకొండ/వరంగల్‌లో ఉన్న చారిత్రాత్మక ఆలయం ఏది?", opts: ["Golconda", "Thousand Pillar Temple", "Charminar", "Lepakshi"], te_opts: ["గోల్కొండ", "వెయ్యి స్తంభాల గుడి", "చార్మినార్", "లేపాక్షి"], ans: 1 },
  { mode: "explorer", cat: "Chemistry", q: "What is the chemical symbol for Gold?", te_q: "బంగారం (Gold) యొక్క రసాయన సంకేతం ఏమిటి?", opts: ["Go", "Gd", "Au", "Ag"], te_opts: ["Go", "Gd", "Au", "Ag"], ans: 2 },
  { mode: "explorer", cat: "Biology", q: "Which organ pumps blood in the human body?", te_q: "మానవ శరీరంలో రక్తాన్ని పంప్ చేసే అవయవం ఏది?", opts: ["Lungs", "Brain", "Heart", "Liver"], te_opts: ["ఊపిరితిత్తులు", "మెదడు", "గుండె", "కాలేయం"], ans: 2 },
  { mode: "explorer", cat: "History", q: "Who is known as the Missile Man of India?", te_q: "భారత క్షిపణి పితామహుడు అని ఎవరిని పిలుస్తారు?", opts: ["C.V. Raman", "Homi Bhabha", "Dr. A.P.J. Abdul Kalam", "Vikram Sarabhai"], te_opts: ["సి.వి. రామన్", "హోమీ భాభా", "డా. ఏ.పీ.జే. అబ్దుల్ కలాం", "విక్రమ్ సారాభాయ్"], ans: 2 },
  { mode: "explorer", cat: "Science", q: "What is the hardest natural substance on Earth?", te_q: "భూమిపై అత్యంత కఠినమైన సహజ పదార్థం ఏది?", opts: ["Iron", "Diamond", "Quartz", "Granite"], te_opts: ["ఇనుము", "వజ్రం (Diamond)", "క్వార్ట్జ్", "గ్రానైట్"], ans: 1 },

  { mode: "master", cat: "Biology", q: "What is the powerhouse of a biological cell?", te_q: "కణశక్తి భాండాగారం అని దేనిని పిలుస్తారు?", opts: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"], te_opts: ["కేంద్రకం", "రైబోజోమ్", "మైటోకాండ్రియా", "సైటోప్లాజమ్"], ans: 2 },
  { mode: "master", cat: "Space", q: "In which year did India launch its first satellite, Aryabhata?", te_q: "భారతదేశం తన మొదటి ఉపగ్రహం ఆర్యభట్టను ఏ సంవత్సరంలో ప్రయోగించింది?", opts: ["1969", "1975", "1984", "1991"], te_opts: ["1969", "1975", "1984", "1991"], ans: 1 },
  { mode: "master", cat: "Physics", q: "What is the SI unit of electrical resistance?", te_q: "విద్యుత్ నిరోధం యొక్క SI ప్రమాణం ఏమిటి?", opts: ["Volt", "Ampere", "Ohm", "Watt"], te_opts: ["వోల్ట్", "ఆంపియర్", "ఓమ్ (Ohm)", "వాట్"], ans: 2 },
  { mode: "master", cat: "Chemistry", q: "Which metal remains liquid at room temperature?", te_q: "గది ఉష్ణోగ్రత వద్ద ద్రవ రూపంలో ఉండే లోహం ఏది?", opts: ["Gallium", "Mercury", "Sodium", "Lead"], te_opts: ["గాలియం", "పాదరసం (Mercury)", "సోడియం", "సీసం"], ans: 1 },
  { mode: "master", cat: "Anatomy", q: "How many bones are in an adult human body?", te_q: "వయోజన మానవ శరీరంలో ఎన్ని ఎముకలు ఉంటాయి?", opts: ["196", "206", "216", "226"], te_opts: ["196", "206", "216", "226"], ans: 1 },
  { mode: "master", cat: "History", q: "Who was the first Indian to win a Nobel Prize?", te_q: "నోబెల్ బహుమతి గెలుచుకున్న మొదటి భారతీయుడు ఎవరు?", opts: ["C.V. Raman", "Rabindranath Tagore", "Amartya Sen", "Mother Teresa"], te_opts: ["సి.వి. రామన్", "రవీంద్రనాథ్ ఠాగూర్", "అమర్త్య సేన్", "మదర్ థెరిసా"], ans: 1 }
];

const BOSSES = [
  { name: "Shadow Imp 👾", hp: 140, atk: 8 },
  { name: "Frost Golem ❄️", hp: 200, atk: 11 },
  { name: "Iron Warlord 🛡️", hp: 260, atk: 14 },
  { name: "Storm Wyvern 🐲", hp: 330, atk: 17 },
  { name: "Inferno Titan 👹", hp: 420, atk: 20 }
];

// Persistent Save
let profile = JSON.parse(localStorage.getItem("blazequest_v4") || "null") || {
  bestScore: 0,
  maxStage: 1,
  kills: 0,
  gems: 0,
  selectedHero: "mage",
  unlockedHeroes: ["mage"],
  lang: "en"
};

function saveProfile() {
  localStorage.setItem("blazequest_v4", JSON.stringify(profile));
  document.getElementById("best-score").textContent = profile.bestScore;
  document.getElementById("max-stage").textContent = profile.maxStage;
  document.getElementById("total-kills").textContent = profile.kills;
  document.getElementById("gems-display").textContent = profile.gems;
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
  rage: 100,
  shieldTimer: 0,
  shieldCharges: 2,
  healCharges: 2,
  bossAttackTimer: 0,
  bossFlash: 0,
  heroRecoil: 0,
  soundOn: true,
  timerId: null,
  currentQuestion: null
};

// Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// Web Audio Combat Sound Effects
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(freq, type = "sawtooth", duration = 0.14) {
  if (!state.soundOn) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.4, audioCtx.currentTime + duration);
  gain.gain.setValueAtTime(0.14, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// Background Embers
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

// Hero Selector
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
        saveProfile();
        renderHeroes();
      } else {
        alert(`Kill more monsters to earn ${h.cost - profile.gems} more Gems!`);
      }
    };
    box.appendChild(btn);
  });
}
saveProfile();
renderHeroes();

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

function shootProjectile(fromPlayer, dmg, size, color, label = "") {
  const startX = fromPlayer ? 75 : canvas.width - 75;
  const targetX = fromPlayer ? canvas.width - 75 : 75;
  const y = canvas.height * 0.56 + (Math.random() - 0.5) * 26;
  projectiles.push({
    fromPlayer,
    x: startX,
    y,
    targetX,
    vx: fromPlayer ? 11 : -9,
    dmg,
    size,
    color,
    label
  });
}

// Main 60FPS Real-Time Combat Loop
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Regenerate Fire Rage smoothly
  if (state.inBattle && !state.paused) {
    state.rage = Math.min(100, state.rage + 0.45);
    document.getElementById("rage-fill").style.width = `${state.rage}%`;
    document.getElementById("rage-text").textContent = `${Math.floor(state.rage)}%`;

    if (state.shieldTimer > 0) state.shieldTimer--;

    // Boss Periodic Fire Attacks!
    state.bossAttackTimer++;
    const attackInterval = state.mode === "junior" ? 190 : state.mode === "explorer" ? 150 : 115;
    if (state.bossAttackTimer >= attackInterval) {
      state.bossAttackTimer = 0;
      const boss = BOSSES[(state.stage - 1) % BOSSES.length];
      shootProjectile(false, boss.atk, 14, "#a855f7");
      playSound(190, "sawtooth", 0.18);
    }
  }

  ctx.save();
  if (shakeFrames > 0) {
    ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
    shakeFrames--;
  }

  // Lava Floor Glow
  const lavaGrad = ctx.createLinearGradient(0, canvas.height - 40, 0, canvas.height);
  lavaGrad.addColorStop(0, "rgba(255, 60, 0, 0)");
  lavaGrad.addColorStop(1, "rgba(255, 60, 0, 0.45)");
  ctx.fillStyle = lavaGrad;
  ctx.fillRect(0, canvas.height - 40, canvas.width, 40);

  // Ambient Arena Sparks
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

  // Hero Sprite (Large & Animated)
  const hero = HEROES.find((h) => h.id === profile.selectedHero) || HEROES[0];
  const bob = Math.sin(Date.now() / 180) * 4;
  if (state.heroRecoil > 0) state.heroRecoil--;
  const heroX = 68 - state.heroRecoil * 2;
  const heroY = canvas.height * 0.62 + bob;

  // Hero Fire Aura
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

  // Boss / Enemy Sprite (Large & Animated)
  const boss = BOSSES[(state.stage - 1) % BOSSES.length];
  const bossIcon = state.battleType === "pvp" ? "🧝‍♀️" : boss.name.split(" ").pop();
  if (state.bossFlash > 0) state.bossFlash--;
  const bossX = canvas.width - 68 + (state.bossFlash > 0 ? (Math.random() - 0.5) * 10 : 0);
  const bossY = canvas.height * 0.62 - bob;

  ctx.beginPath();
  ctx.arc(bossX, bossY - 14, 38, 0, Math.PI * 2);
  ctx.fillStyle = state.bossFlash > 0 ? "rgba(255, 0, 0, 0.55)" : "rgba(168, 85, 247, 0.24)";
  ctx.fill();

  ctx.font = "64px serif";
  ctx.fillText(bossIcon, bossX, bossY);

  // Update & Draw Multiple Simultaneous Projectiles!
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.x += p.vx;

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
        if (state.p2Hp <= 0 && state.inBattle) {
          handleVictory();
        }
      } else {
        const finalDmg = state.shieldTimer > 0 ? Math.max(1, Math.round(p.dmg * 0.25)) : p.dmg;
        state.p1Hp = Math.max(0, state.p1Hp - finalDmg);
        addFloatText(75, 50, state.shieldTimer > 0 ? `🛡️ -${finalDmg}` : `-${finalDmg}`, "#f87171");
        updateHud();
        if (state.p1Hp <= 0 && state.inBattle) {
          handleDefeat();
        }
      }
      projectiles.splice(i, 1);
    }
  }

  // Particles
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

  // Floating Damage Numbers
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

// LIVE ACTION BUTTONS
// 1. Rapid Fireball (Tap Canvas OR Fireball Button!)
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
canvas.onclick = fireBasicAttack;

// 2. Puzzle Wave (Quick 5-sec mini puzzle -> Unleashes 3-Fireball Wave!)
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
            // Fire 3 consecutive flame waves!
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

// 3. Knowledge Meteor Strike (Answer 1 Question -> Drops Massive Kill Meteor!)
document.getElementById("btn-knowledge-meteor").onclick = () => {
  if (!state.inBattle) return;
  state.paused = true;
  document.getElementById("quiz-panel").classList.remove("hidden");
  document.getElementById("puzzle-panel").classList.add("hidden");
  openMeteorQuiz();
};

function openMeteorQuiz() {
  const pool = QUESTIONS.filter((q) => q.mode === state.mode);
  const qObj = pool[Math.floor(Math.random() * pool.length)];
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

// Shield & Heal Buttons
document.getElementById("btn-shield").onclick = () => {
  if (!state.inBattle || state.shieldCharges <= 0) return;
  state.shieldCharges--;
  state.shieldTimer = 240; // ~4 seconds of 75% damage reduction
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

// Navigation & Stage Flow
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
  saveProfile();

  document.getElementById("end-emoji").textContent = "💥";
  document.getElementById("end-title").textContent = "Defeated in Battle!";
  document.getElementById("end-summary").textContent = `Score: ${state.score} • Keep upgrading your hero!`;
  document.getElementById("end-gems").textContent = "+5 💎 Survival Gems";
  profile.gems += 5;
  saveProfile();

  const btn = document.getElementById("modal-primary-btn");
  btn.textContent = "Fight Again ⚔️";
  btn.onclick = () => { state.stage = 1; state.score = 0; startBattle(); };
  document.getElementById("end-modal").classList.remove("hidden");
}

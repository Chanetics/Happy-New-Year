// ===== EDIT YOUR LETTERS HERE (they appear one by one) =====
const letters = [
  "First of all, I would like to say thank you for everything, po. You made me such a happy person, and I’m genuinely grateful that our paths crossed. You’re the one who taught me how to love in ways I never thought I could. “Ang sarap mong mahalin.” HAHAHAHAHAHA. I’m really, really happy that I met you, and if I could go back to the day we first met, (gigaan og bangko) HAHAAHHHAHA I would still choose you over and over again. You have no idea how much happiness you bring into my life. Even the simplest moments become special just because I get to share them with you. Grabe, super in love jd ko nmo po HAHAHAHA.",
  "Mag-math ko ha, wala lang, i-flex lang nako slight akong pagka-engineering student. HAHAHAHAHA. If my happiness were an equation, ikaw gyud ang answer. My love for you is like infinity (∞), walay katapusan, and it keeps growing every single day. You’re my constant in a world full of variables, and bisag unsa pa ka-complicated ang equation sa life, I hope we always find a way to solve it together. Kay sa tanang variables nga pwede mausab, ikaw akong constant nga dili nako ganahan mawala. HAHAHAHAHA. EYYYY I KNOW MEDYO CRINGE BUT DONT CARE 🤪🤪",
  "Ha Waray pa, nalilipay gud ako nga nagkakilala kita. Diri ko gud ginlalaoman nga mayda tawo nga makakahatag ha akon hin sugad hini nga kalipay. Hinigugma ko ikaw, ngan importante ka gud ha akon. HAHAHAHAHA. I hope this new year gives us more beautiful memories, more laughter, more adventures, and more moments nga kita la an nakakaintindi. Diri man ako perpekto, pero karuyag ko nga padayon nga mag-aram kon paonan-o ka hihigugmaon hin mas maupay kada adlaw. Thank you for coming into my life and making everything feel a little more beautiful. Nalilipay gud ako nga ikaw an akon nakilala, ngan kon papapilion ako utro, ikaw la gihapon an akon pipilion. Diri la yana, kundi bisan ha masunod pa nga mga tuig. Happy New Year, my love! Hinigugma ko ikaw hin duro.",
  "SOURCE: gpt translator HAHAHHAA pero mao rani main context sa message (waray)\n\nI'm so happy our paths crossed. I may not be perfect, but I want to keep choosing you, loving you, and making more beautiful memories with you."
];

// ===== LETTER UNDER THE CHURCH PHOTOS =====
const churchLetter = [
  "9/9 churches with you, baby! 7 Misa de Gallo and 2 Simbang Gabi. 🥹❤️",
  "I'm genuinely happy nga nahuman nato ni together. One of the best memories so far! It's not just about completing nine churches, but also the little moments, prayers, and experiences we shared along the way.",
  "I'm really grateful nga ikaw akong kauban ani nga journey bahalag permi ka malate HAHHAAHAHA joke. It's extra special knowing that we made these memories while keeping God at the center of everything.",
  "Hopefully, more beautiful memories and adventures together, baby! May God continue to guide us and bless us in everything we do. Thank you for making this experience memorable. ❤️",
  "When Sinulog comes, I hope we can complete all the novena masses together. PIT SENYORR PO!"
];

// Midnight, January 1, 2027, Philippine time
const target = new Date("2027-01-01T00:00:00+08:00").getTime();

// For testing: add ?test to the end of the link to unlock right away
const testMode = new URLSearchParams(location.search).has("test");

const $ = (id) => document.getElementById(id);
const openBtn = $("open-btn");
const pad = (n) => String(n).padStart(2, "0");

function tick() {
  const left = testMode ? 0 : Math.max(0, target - Date.now());
  const s = Math.ceil(left / 1000);

  $("days").textContent = Math.floor(s / 86400);
  $("hours").textContent = pad(Math.floor(s / 3600) % 24);
  $("minutes").textContent = pad(Math.floor(s / 60) % 60);
  $("seconds").textContent = pad(s % 60);

  if (left === 0) {
    openBtn.disabled = false;
    $("hint").textContent = "it's time! tap the button ♡";
    clearInterval(timer);
  }
}

const timer = setInterval(tick, 250);
tick();

function openSurprise() {
  $("countdown-page").hidden = true;
  $("surprise-page").hidden = false;
  window.scrollTo(0, 0);
  showLetters();
  celebrate();
}

openBtn.addEventListener("click", openSurprise);

const TYPING_SPEED = 35; // milliseconds per character (lower = faster)
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// types a letter one character at a time, paragraph after paragraph.
// The space for the whole letter is reserved first (the not-yet-typed text is
// invisible), so nothing moves or shakes while she scrolls.
async function typeLetter(container, paragraphs) {
  const cards = paragraphs.map((text) => {
    const card = document.createElement("p");
    card.className = "card show";
    const typed = document.createElement("span");
    const rest = document.createElement("span");
    rest.style.visibility = "hidden";
    rest.textContent = text;
    card.append(typed, rest);
    container.appendChild(card);
    return { typed, rest, chars: Array.from(text) }; // keeps emojis whole
  });

  await wait(1500);
  for (const { typed, rest, chars } of cards) {
    for (let i = 1; i <= chars.length; i++) {
      typed.textContent = chars.slice(0, i).join("");
      rest.textContent = chars.slice(i).join("");
      await wait(TYPING_SPEED);
    }
    await wait(800);
  }
}

async function showLetters() {
  await typeLetter($("letter"), letters);
  // the letter is done: show the next button
  $("memories-btn").hidden = false;
}

$("memories-btn").addEventListener("click", () => {
  $("surprise-page").hidden = true;
  $("memories-page").hidden = false;
  window.scrollTo(0, 0);
  celebrate();
  startFireworks();
  typeLetter($("church-letter"), churchLetter).then(() => {
    $("home-btn").hidden = false;
  });
});

// ===== EFFECTS =====
function spawn(symbol, className, styles, life) {
  const el = document.createElement("span");
  el.className = className;
  el.textContent = symbol;
  Object.assign(el.style, styles);
  $("effects").appendChild(el);
  setTimeout(() => el.remove(), life);
}

const rand = (min, max) => min + Math.random() * (max - min);

// hearts and sparkles that keep floating up
setInterval(() => {
  if (document.hidden) return;
  const symbols = ["♥", "♡", "✦", "❀"];
  spawn(symbols[Math.floor(rand(0, symbols.length))], "float", {
    left: rand(0, 96) + "vw",
    fontSize: rand(14, 30) + "px",
    animationDuration: rand(6, 10) + "s"
  }, 10000);
}, 450);

// heart fireworks when the surprise opens
function celebrate() {
  for (let b = 0; b < 6; b++) {
    setTimeout(() => {
      const x = rand(15, 85), y = rand(10, 55);
      for (let i = 0; i < 18; i++) {
        const angle = (i / 18) * Math.PI * 2;
        const node = { left: x + "vw", top: y + "vh", color: ["#fff", "#ffd1dc", "#ffd98a", "#ff8fab"][b % 4] };
        node["--dx"] = Math.cos(angle) * 110 + "px";
        node["--dy"] = Math.sin(angle) * 110 + "px";
        spawnBurst(node);
      }
    }, b * 450);
  }
}

function spawnBurst({ left, top, color, ...vars }) {
  const el = document.createElement("span");
  el.className = "burst";
  el.textContent = "♥";
  Object.assign(el.style, { left, top, color });
  for (const k in vars) el.style.setProperty(k, vars[k]);
  $("effects").appendChild(el);
  setTimeout(() => el.remove(), 1600);
}

$("home-btn").addEventListener("click", () => {
  $("memories-page").hidden = true;
  $("home-page").hidden = false;
  window.scrollTo(0, 0);
  startFireworks();
});

// ===== FIREWORKS =====
const canvas = $("fireworks");
const ctx = canvas.getContext("2d");
const colors = ["#ffd98a", "#ffffff", "#ff8fab", "#9be7ff", "#c8a2ff", "#ffb347"];
let rockets = [];
let sparks = [];
let fireworksOn = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function launch() {
  rockets.push({
    x: rand(0.1, 0.9) * canvas.width,
    y: canvas.height,
    top: rand(0.1, 0.5) * canvas.height,
    color: colors[Math.floor(rand(0, colors.length))]
  });
}

function explode({ x, y, color }) {
  const size = Math.min(canvas.width, 700) / 140;
  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2;
    const speed = rand(0.4, 1) * size;
    sparks.push({ x, y, color, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1 });
  }
}

function dot(x, y, r, color, alpha) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  rockets = rockets.filter((r) => {
    r.y -= canvas.height / 70;
    dot(r.x, r.y, 3, r.color, 1);
    dot(r.x, r.y + 14, 2, r.color, 0.4);
    if (r.y > r.top) return true;
    explode(r);
    return false;
  });

  sparks = sparks.filter((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.97;
    p.vy = p.vy * 0.97 + 0.05; // gravity
    p.life -= 0.014;
    if (p.life <= 0) return false;
    dot(p.x, p.y, 2.5, p.color, p.life);
    return true;
  });

  requestAnimationFrame(draw);
}

function startFireworks() {
  if (fireworksOn) return;
  fireworksOn = true;
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  launch();
  setInterval(() => { if (!document.hidden) launch(); }, 700);
  draw();
}

// fireworks on every slide, starting right away
startFireworks();

// last slide: tap the sky to launch a firework there
$("home-page").addEventListener("click", (event) => {
  rockets.push({ x: event.clientX, y: canvas.height, top: event.clientY, color: colors[Math.floor(rand(0, colors.length))] });
});

// last slide: a big show as soon as it opens
$("home-btn").addEventListener("click", () => {
  for (let i = 0; i < 12; i++) setTimeout(launch, i * 300);
});

// ===== LAST SLIDE: CITY LIGHTS =====
function drawCity() {
  const city = $("city");
  const w = window.innerWidth, h = window.innerHeight, dpr = window.devicePixelRatio || 1;
  city.width = w * dpr;
  city.height = h * dpr;
  const c = city.getContext("2d");
  c.scale(dpr, dpr);

  // same "random" city every time it is redrawn
  let seed = 42;
  const r = (min, max) => min + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (max - min);
  const box = (x, y, bw, bh, color, alpha = 1) => {
    c.globalAlpha = alpha;
    c.fillStyle = color;
    c.fillRect(x, y, bw, bh);
  };
  const shore = h * 0.77;
  const lights = ["#ffd58a", "#ffe9bd", "#ffb45e", "#fff6e6", "#bfe3ff"];
  const light = () => lights[Math.floor(r(0, lights.length))];

  // warm glow of the city against the sky
  const glow = c.createLinearGradient(0, h * 0.5, 0, shore);
  glow.addColorStop(0, "rgba(255,140,90,0)");
  glow.addColorStop(1, "rgba(255,170,100,0.55)");
  box(0, h * 0.5, w, shore - h * 0.5, glow);

  // three rows of buildings, from far (hazy) to near (dark)
  [
    { color: "#70203f", tall: 0.21, lit: 0.25 },
    { color: "#43112c", tall: 0.17, lit: 0.3 },
    { color: "#1c0715", tall: 0.11, lit: 0.36 }
  ].forEach((row) => {
    for (let x = -10; x < w; ) {
      const bw = r(24, 60);
      const bh = h * row.tall * r(0.4, 1);
      const top = shore - bh;
      box(x, top, bw, bh, row.color);
      box(x, top, 1.5, bh, "#ff9db8", 0.18); // lit edge
      if (r(0, 1) < 0.3) box(x + bw * 0.25, top - 7, bw * 0.5, 7, row.color);
      if (bh > h * row.tall * 0.8) {
        box(x + bw / 2, top - 22, 1.5, 22, row.color);
        box(x + bw / 2 - 1, top - 24, 3.5, 3.5, "#ff4d4d");
      }
      const color = light();
      for (let wy = top + 6; wy < shore - 5; wy += 8) {
        for (let wx = x + 4; wx < x + bw - 5; wx += 7) {
          if (r(0, 1) < row.lit) box(wx, wy, 3, 4, color, r(0.45, 1));
        }
      }
      x += bw + r(-4, 5);
    }
  });

  // water with shimmering reflections
  const water = c.createLinearGradient(0, shore, 0, h);
  water.addColorStop(0, "#3a0b22");
  water.addColorStop(1, "#12040c");
  box(0, shore, w, h - shore, water);
  for (let x = 4; x < w; x += r(5, 16)) {
    const color = light();
    const length = r(0.25, 1) * (h - shore);
    const width = r(1.5, 4);
    for (let y = shore + 3; y < shore + length; y += 5) {
      const fade = 1 - (y - shore) / length;
      box(x + r(-3, 3), y, width + r(0, 6), 2, color, fade * 0.7);
    }
  }

  // street lamps along the shore, with a soft glow
  c.shadowBlur = 12;
  for (let x = 6; x < w; x += r(14, 30)) {
    c.shadowColor = "#ffc46b";
    box(x, shore - 3, 3.5, 3.5, "#fff1c9");
  }
  c.shadowBlur = 0;
  c.globalAlpha = 1;
}

drawCity();
window.addEventListener("resize", drawCity);
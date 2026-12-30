// =====================================================
// HALIMO NEW YEAR WEBSITE — CUSTOMIZE THESE SETTINGS
// =====================================================

// 1) Set a secret code Halimo can enter.
// This is a fun surprise gate, NOT secure authentication.
// Anyone who can inspect the website source can find this code.
const SECRET_CODE = "HALIMO2027";

// 2) Edit the message below to make it truly yours.
const LETTER_TEXT = `Mpendwa Halimo,

Kuna mambo ambayo moyo wangu umekuwa ukitamani kukuambia, lakini kila ninapojaribu kuyatafuta maneno yake, nahisi lugha haitoshi kueleza kile ninachokihisi.

Kwanza, nataka ujue kwamba wewe si mtu wa kawaida katika maisha yangu. Umeacha alama ndani ya moyo wangu ambayo si rahisi kuifuta. Huenda usijue ni mara ngapi nimejikuta nikitabasamu ninapokuwaza, ni mara ngapi nimekuwa nikitamani ungekuwa karibu nami, au ni mara ngapi nimekuwa nikitamani ningekuwa na uwezo wa kupunguza umbali uliopo kati yetu.

Halimo, kama kuna kitu kimoja ninachotamani katika mwaka huu mpya, si utajiri, si umaarufu, wala si mafanikio yangu peke yangu. Natamani kukuona ukiwa na furaha, ukiwa salama, ukitimiza ndoto zako na ukiwa na sababu nyingi za kutabasamu.

Samahani kwa nyakati ambazo huenda sikukuelewa, maan umeniambia upendo ni pale mtu anapokuelewa pia samahani kwa maneno ambayo huenda hayakukufurahisha, au kwa nyakati ambazo sikukuonyesha vya kutosha jinsi ulivyo wa thamani kwangu. Mimi si mkamilifu, lakini hisia zangu kwako ni za kweli. Ninajifunza kila siku kuwa mtu bora zaidi lakini kila siku ndo nazidikua mtu mbaya zaidi.

Siku moja, ningependa tusikumbuke tu ujumbe tuliotumiana kwenye simu. Ningependa tukumbuke siku tulizokutana, vicheko vyetu, matembezi yetu, ndoto tulizoshirikiana na namna tulivyokuwa tukimshukuru Mungu kwa kutupa nafasi ya kuwa sehemu ya maisha ya kila mmoja.

Na kama kuna siku dunia itakuwa nzito kwako, natamani ukumbuke kwamba kuna mtu anayekuombea mema, anayetamani kukuona ukifanikiwa na anayethamini uwepo wako.

Asante kwa kuwa Halimo. Asante kwa kila tabasamu, kila mazungumzo na kila kumbukumbu. Sitaki kukuahidi maisha yasiyo na changamoto; natamani uwe na ujasiri wa kukabiliana na mambo kwa upendo, heshima na ukweli.

Nakutakia heri ya Mwaka Mpya, Halimo 🎇

Mwaka mpya ulete amani moyoni mwako, furaha katika maisha yako na utimilifu wa ndoto zako. Na kama Mungu atatupa nafasi, natamani tuendelee kua pamoja kila wakati.

Jah bless you and your lovely family 🙏🏾`;

// 3) Countdown target: local device time at midnight, Jan 1, 2027.
const NEW_YEAR = new Date(2027, 0, 1, 0, 0, 0);

// ---------- SECRET CODE GATE ----------
const gate = document.getElementById("gate");
const site = document.getElementById("site");
const gateForm = document.getElementById("gateForm");
const secretInput = document.getElementById("secretInput");
const gateError = document.getElementById("gateError");

gateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (secretInput.value.trim().toUpperCase() === SECRET_CODE.toUpperCase()) {
    gate.classList.add("hidden");
    site.classList.remove("hidden");
    startCountdown();
    startFloatingHearts();
  } else {
    gateError.textContent = "That code doesn't seem right. Try again ❤️";
    secretInput.value = "";
    secretInput.focus();
  }
});

// ---------- ENVELOPE + TYPING LETTER ----------
const envelopeBtn = document.getElementById("envelopeBtn");
const letterPanel = document.getElementById("letterPanel");
const typedLetter = document.getElementById("typedLetter");
const replayTyping = document.getElementById("replayTyping");
const envelopeHint = document.getElementById("envelopeHint");

let typingTimer = null;

function typeLetter() {
  clearInterval(typingTimer);
  typedLetter.textContent = "";
  let index = 0;

  typingTimer = setInterval(() => {
    typedLetter.textContent += LETTER_TEXT.charAt(index);
    index += 1;

    if (index >= LETTER_TEXT.length) {
      clearInterval(typingTimer);
    }
  }, 24);
}

envelopeBtn.addEventListener("click", () => {
  const isOpen = envelopeBtn.classList.toggle("open");
  envelopeBtn.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    letterPanel.classList.remove("hidden");
    envelopeHint.textContent = "Your letter is open ❤️";
    typeLetter();
    setTimeout(() => letterPanel.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
  } else {
    letterPanel.classList.add("hidden");
    envelopeHint.textContent = "Open your letter ❤️";
    clearInterval(typingTimer);
  }
});

replayTyping.addEventListener("click", typeLetter);

// ---------- BACKGROUND MUSIC ----------
const musicBtn = document.getElementById("musicBtn");
const backgroundMusic = document.getElementById("backgroundMusic");

musicBtn.addEventListener("click", async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      musicBtn.textContent = "♫ Pause music";
    } catch (error) {
      musicBtn.textContent = "Add assets/music.mp3";
    }
  } else {
    backgroundMusic.pause();
    musicBtn.textContent = "♫ Play music";
  }
});

// ---------- NEW YEAR COUNTDOWN ----------
function updateCountdown() {
  const now = new Date();
  const distance = NEW_YEAR.getTime() - now.getTime();

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      '<p class="section-copy">Happy New Year 2027! May it be beautiful. ❤️</p>';
    return false;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
  return true;
}

function startCountdown() {
  updateCountdown();
  const timer = setInterval(() => {
    if (!updateCountdown()) clearInterval(timer);
  }, 1000);
}

// ---------- FLOATING HEARTS ----------
const heartsContainer = document.getElementById("hearts-container");

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 17) + "px";
  const duration = 8 + Math.random() * 8;
  heart.style.animationDuration = duration + "s";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

function startFloatingHearts() {
  for (let i = 0; i < 10; i++) setTimeout(createHeart, i * 250);
  setInterval(createHeart, 900);
}

// ---------- FIREWORKS CANVAS ----------
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [];
let animationFrame = null;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function burst(x, y) {
  const count = 65;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.2 + Math.random() * 4;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 55 + Math.random() * 25,
      maxLife: 80,
      size: 1.5 + Math.random() * 2.2,
      hue: 340 + Math.random() * 45
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter(p => p.life > 0);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.vx *= 0.99;
    p.vy *= 0.99;
    p.life -= 1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.life / p.maxLife})`;
    ctx.fill();
  }

  if (particles.length > 0) {
    animationFrame = requestAnimationFrame(animateFireworks);
  } else {
    cancelAnimationFrame(animationFrame);
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

function celebrate() {
  burst(window.innerWidth * (0.2 + Math.random() * 0.6),
        window.innerHeight * (0.18 + Math.random() * 0.35));
  if (!animationFrame) animateFireworks();
}

document.getElementById("fireworksBtn").addEventListener("click", () => {
  celebrate();
  setTimeout(celebrate, 350);
  setTimeout(celebrate, 700);
});

// ---------- YES / NO QUESTION ----------
const answerMessage = document.getElementById("answerMessage");

document.getElementById("yesBtn").addEventListener("click", () => {
  answerMessage.textContent = "That makes me happy. Thank you for being you, Halimo! ❤️";
  for (let i = 0; i < 4; i++) setTimeout(celebrate, i * 250);
});

document.getElementById("noBtn").addEventListener("click", () => {
  answerMessage.textContent = "That's okay. I still wish you a wonderful, happy New Year. ❤️";
});

const bgMusic = document.getElementById("backgroundMusic");

if (bgMusic) {
    bgMusic.volume = 0.45;

    function startBackgroundMusic() {
        bgMusic.play().catch(error => {
            console.log("Music could not start:", error);
        });
    }

    document.addEventListener("click", startBackgroundMusic, {
        once: true
    });

    document.addEventListener("keydown", startBackgroundMusic, {
        once: true
    });
}
// ---------- VOICE MESSAGE CONTROL ----------
const voiceMessage = document.getElementById("voiceMessage");

if (voiceMessage && bgMusic) {

    voiceMessage.addEventListener("play", () => {
        bgMusic.pause();
        musicBtn.textContent = "♫ Music paused";
    });

    voiceMessage.addEventListener("ended", () => {
        bgMusic.play().catch(error => {
            console.log("Music resume failed:", error);
        });
        musicBtn.textContent = "♫ Pause music";
    });

    voiceMessage.addEventListener("pause", () => {
        if (!voiceMessage.ended) {
            bgMusic.play().catch(error => {
                console.log("Music resume failed:", error);
            });
        }
    });
}
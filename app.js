/* Paste Namti's real paragraphs into LETTERS whenever you have them. */
const LETTERS = [
  {
    title: "the year we kept talking",
    body: "We’ve been friends for a little over a year, which is a short sentence for something that already feels like a whole weather system. You walked in with cats in your pocket, momos on the brain, and a talent for turning a “quick yap” into a bedtime story. I didn’t know I was signing up for a full archive of your thoughts. I’m glad I did.",
  },
  {
    title: "you, collecting the world",
    body: "You keep trinkets the way some people keep secrets — small, shining, and suddenly important. A keychain isn’t just a keychain if you chose it. A dumpling with a face isn’t just cute; it’s evidence that you still let the world be tender. This little website is trying to be another trinket. Keep it. Tap it. Let it sit in your camera roll like a charm on a bag.",
  },
  {
    title: "nineteen looks good on you",
    body: "Nineteen is a cherry-red age. Loud enough to be seen, sweet enough to stain your fingers. I hope this year gives you sunflowers that actually turn toward you, extra momos when you didn’t ask, a new cat in some form (real, drawn, or hanging from a keyring), and enough room to keep yapping without anyone telling you to make it shorter.",
  },
  {
    title: "if this were a voice note",
    body: "It would be too long. It would loop. It would mention cherries twice and cats three times and still forget half of what I meant. So I made you a page instead — a place where the songs shuffle, the petals fall, and the letter doesn’t disappear when the chat does. Happy birthday, Namti. Eat something ridiculous. Wear the colour. Be nineteen like you mean it.",
  },
];

const YAPS = [
  {
    title: "certified yapper",
    body: "You do not text. You broadcast. A simple ‘hey’ from you can arrive with three plot twists, a cat update, and a ranking of dumpling fillings. Never stop. The world is quieter without your paragraphs.",
  },
  {
    title: "cat person, obviously",
    body: "If it has ears and an attitude, you will love it. Gojo-cat, Geto-cat, any cat that fits on a keyring. I hope nineteen brings you at least one more creature — real or resin — to add to the collection.",
  },
  {
    title: "momo supremacy",
    body: "Favourite food, favourite mood, favourite tiny dumpling with a face. Some people grow up and get boring about dinner. You stayed loyal to steamed pockets of joy. Correct choice.",
  },
  {
    title: "sunflowers & cherries",
    body: "Gold that looks at the sun. Red that stains a summer. You get both, because of course you do. This whole page is cherry red on purpose — your colour, worn like a favourite ribbon.",
  },
];

const PLAYLIST = [
  { src: "media/songs/iss-tarah.mp3", title: "Iss Tarah — Chaar Diwaari ft. Sonu Nigam" },
  { src: "media/songs/ik-kudi.mp3", title: "Ik Kudi — Arpit Bala & Wolf.Cryman" },
  { src: "media/songs/paro.mp3", title: "Paro — Aditya Rikhari" },
  { src: "media/songs/bargad.mp3", title: "bargad — sufr ft. Arpit Bala, toorjo dey" },
];

const envelopeScreen = document.getElementById("envelopeScreen");
const gift = document.getElementById("gift");
const playerEl = document.getElementById("player");
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const trackTitle = document.getElementById("trackTitle");
const trackTime = document.getElementById("trackTime");
const seek = document.getElementById("seek");
const charmNote = document.getElementById("charmNote");

let order = shuffle([...PLAYLIST.keys()]);
let index = 0;
let seeking = false;

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function loadCurrent() {
  const track = PLAYLIST[order[index]];
  audio.src = track.src;
  trackTitle.textContent = track.title;
}

function playCurrent() {
  loadCurrent();
  audio.play().catch(() => {});
  playBtn.textContent = "❚❚";
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

document.getElementById("openGift").addEventListener("click", () => {
  envelopeScreen.style.display = "none";
  gift.hidden = false;
  playerEl.hidden = false;
  playCurrent();
});

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "❚❚";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + order.length) % order.length;
  playCurrent();
});

nextBtn.addEventListener("click", () => {
  index = (index + 1) % order.length;
  playCurrent();
});

audio.addEventListener("ended", () => {
  index = (index + 1) % order.length;
  playCurrent();
});

audio.addEventListener("timeupdate", () => {
  if (!seeking && audio.duration) {
    seek.value = String((audio.currentTime / audio.duration) * 100);
  }
  trackTime.textContent = formatTime(audio.currentTime);
});

seek.addEventListener("input", () => {
  seeking = true;
});

seek.addEventListener("change", () => {
  if (audio.duration) {
    audio.currentTime = (Number(seek.value) / 100) * audio.duration;
  }
  seeking = false;
});

document.getElementById("mainLetter").innerHTML = LETTERS.map(
  (letter) => `<p><strong>${letter.title}.</strong> ${letter.body}</p>`
).join("");

document.getElementById("yapGrid").innerHTML = YAPS.map(
  (letter, i) => `
    <article class="yap-card ${i === 0 ? "featured" : ""}">
      <h3>${letter.title}</h3>
      <p>${letter.body}</p>
    </article>
  `
).join("");

document.querySelectorAll(".charm").forEach((button) => {
  button.addEventListener("click", () => {
    charmNote.textContent = button.dataset.note;
  });
});

const hunt = document.getElementById("cherryHunt");
const huntStatus = document.getElementById("huntStatus");
let found = 0;

for (let i = 0; i < 19; i += 1) {
  const cherry = document.createElement("button");
  cherry.className = "tiny-cherry";
  cherry.type = "button";
  cherry.textContent = "·";
  cherry.setAttribute("aria-label", `Cherry ${i + 1}`);
  cherry.addEventListener("click", () => {
    if (cherry.classList.contains("found")) return;
    cherry.classList.add("found");
    cherry.textContent = "♥";
    found += 1;
    huntStatus.textContent =
      found === 19 ? "19 / 19 — happy birthday, you found them all." : `${found} / 19 found`;
  });
  hunt.appendChild(cherry);
}

const petalLayer = document.getElementById("petals");
for (let i = 0; i < 22; i += 1) {
  const petal = document.createElement("span");
  petal.className = `petal${i % 4 === 0 ? " gold" : ""}`;
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDuration = `${8 + Math.random() * 10}s`;
  petal.style.animationDelay = `${Math.random() * 8}s`;
  petal.style.opacity = String(0.35 + Math.random() * 0.45);
  petalLayer.appendChild(petal);
}

loadCurrent();

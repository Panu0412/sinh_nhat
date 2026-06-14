const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
const surpriseBtn = document.getElementById("surpriseBtn");
const openLetterBtn = document.getElementById("openLetterBtn");
const letterModal = document.getElementById("letterModal");
const candleBtn = document.getElementById("candleBtn");
const flame = document.getElementById("flame");
const musicToggle = document.getElementById("musicToggle");
const themeToggle = document.getElementById("themeToggle");
const photoModeBtn = document.getElementById("photoModeBtn");
const prevWish = document.getElementById("prevWish");
const nextWish = document.getElementById("nextWish");
const wishText = document.getElementById("wishText");
const wishDots = document.getElementById("wishDots");
const memories = document.querySelectorAll(".memory");
const memoryDisplay = document.getElementById("memoryDisplay");
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

const wishes = [
  "Mong Trang luôn được yêu thương đúng cách và gặp những người làm ngày của bạn nhẹ nhàng hơn.",
  "Chúc Trang tuổi mới học được điều mình thích, làm được điều mình muốn và nghỉ ngơi thật thoải mái.",
  "Mong năm nay của Trang có nhiều tin vui, nhiều chuyến đi đẹp và thật nhiều tấm ảnh đáng nhớ.",
  "Chúc Trang giữ được sự dịu dàng của mình, nhưng cũng thật mạnh mẽ khi cần bảo vệ những điều quan trọng.",
  "Mong sinh nhật này mở ra một chương mới ấm áp, may mắn và đầy những điều xứng đáng với Trang."
];

const giftMessages = [
  "Bạn vừa nhận được một chiếc ôm từ xa và một ngày sinh nhật thật ngọt.",
  "Món quà là một năm 22 tuổi nhiều cơ hội, ít muộn phiền và thật nhiều nụ cười.",
  "Hôm nay Trang là nhân vật chính. Mọi điều đẹp đều nên ưu tiên bạn trước."
];

let confetti = [];
let wishIndex = 0;
let audioContext;
let musicInterval;
let isMusicPlaying = false;

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function makeConfetti(amount = 150) {
  const colors = ["#e84f8a", "#ffd166", "#4fbfa8", "#ff8b73", "#ffffff"];
  confetti = Array.from({ length: amount }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * 0.4,
    size: 6 + Math.random() * 9,
    speed: 2 + Math.random() * 4,
    drift: -1.5 + Math.random() * 3,
    angle: Math.random() * Math.PI,
    spin: -0.18 + Math.random() * 0.36,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  requestAnimationFrame(drawConfetti);
}

function drawConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  confetti.forEach((piece) => {
    piece.y += piece.speed;
    piece.x += piece.drift;
    piece.angle += piece.spin;

    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.angle);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.55);
    ctx.restore();
  });

  confetti = confetti.filter((piece) => piece.y < window.innerHeight + 30);
  if (confetti.length) {
    requestAnimationFrame(drawConfetti);
  } else {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

function renderWish() {
  wishText.textContent = wishes[wishIndex];
  wishDots.innerHTML = wishes
    .map((_, index) => `<span class="${index === wishIndex ? "active" : ""}"></span>`)
    .join("");
}

function changeWish(direction) {
  wishIndex = (wishIndex + direction + wishes.length) % wishes.length;
  renderWish();
  makeConfetti(28);
}

function playNote(frequency, duration, delay) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, audioContext.currentTime + delay);
  gain.gain.linearRampToValueAtTime(0.08, audioContext.currentTime + delay + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + delay + duration);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(audioContext.currentTime + delay);
  oscillator.stop(audioContext.currentTime + delay + duration + 0.04);
}

function playMelody() {
  if (!audioContext) {
    audioContext = new AudioContext();
  }

  const notes = [392, 392, 440, 392, 523.25, 493.88];
  notes.forEach((note, index) => playNote(note, 0.22, index * 0.26));
}

function toggleMusic() {
  if (isMusicPlaying) {
    clearInterval(musicInterval);
    isMusicPlaying = false;
    musicToggle.querySelector(".icon").textContent = "♪";
    musicToggle.setAttribute("aria-label", "Bật nhạc nền");
    return;
  }

  playMelody();
  musicInterval = setInterval(playMelody, 2200);
  isMusicPlaying = true;
  musicToggle.querySelector(".icon").textContent = "Ⅱ";
  musicToggle.setAttribute("aria-label", "Tắt nhạc nền");
}

surpriseBtn.addEventListener("click", () => makeConfetti(190));

openLetterBtn.addEventListener("click", () => {
  if (typeof letterModal.showModal === "function") {
    letterModal.showModal();
  }
  makeConfetti(90);
});

candleBtn.addEventListener("click", () => {
  flame.classList.toggle("out");
  candleBtn.textContent = flame.classList.contains("out") ? "Thắp lại" : "Thổi nến";
  makeConfetti(60);
});

musicToggle.addEventListener("click", toggleMusic);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("night");
  themeToggle.querySelector(".icon").textContent = document.body.classList.contains("night") ? "☀" : "☾";
});

photoModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("photo-mode");
  photoModeBtn.textContent = document.body.classList.contains("photo-mode") ? "Thoát ảnh" : "Chế độ ảnh";
});

prevWish.addEventListener("click", () => changeWish(-1));
nextWish.addEventListener("click", () => changeWish(1));

memories.forEach((memory) => {
  memory.addEventListener("click", () => {
    memories.forEach((item) => item.classList.remove("active"));
    memory.classList.add("active");
    memoryDisplay.textContent = memory.dataset.memory;
    makeConfetti(34);
  });
});

giftBox.addEventListener("click", () => {
  const message = giftMessages[Math.floor(Math.random() * giftMessages.length)];
  giftBox.classList.toggle("open");
  giftMessage.textContent = giftBox.classList.contains("open") ? message : "Hộp quà vẫn đang đợi được mở.";
  makeConfetti(80);
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
renderWish();

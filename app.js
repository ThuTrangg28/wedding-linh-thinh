"use strict";
const $ = (s) => document.querySelector(s);
const fortunes = [
  [
    "ĐẠI CÁT",
    "Ví dày, bụng no",
    "Mong anh chị tiền đầy ví, đồ ăn đầy tủ lạnh, cuối tháng vẫn còn dư.",
  ],
  [
    "ĐẠI HỶ",
    "Nhà đầy tiếng cười",
    "Chúc anh chị ngày nào cũng có chuyện vui để kể nhau nghe.",
  ],
  [
    "ĐẠI LỘC",
    "Tiền vào như nước",
    "Mong lương tăng đều, công việc thuận lợi, mua đồ ngon không phải đắn đo.",
  ],
  [
    "THƯỢNG CÁT",
    "Đi đâu cũng vui",
    "Chúc anh chị có thật nhiều chuyến đi cùng nhau, ít delay, nhiều ảnh đẹp.",
  ],
  [
    "AN KHANG",
    "Ngủ ngon, ít deadline",
    "Mong cả hai luôn khỏe mạnh, bình an và có thời gian dành cho nhau.",
  ],
  [
    "PHÚC LỘC",
    "Ăn gì cũng ngon",
    "Chúc bữa cơm nào cũng ngon, có người chia miếng cuối mà không giành nhau.",
  ],
  [
    "ĐẠI HỶ",
    "May mắn có đôi",
    "Mong những điều tốt đẹp cứ thế đến, và những ngày bình thường cũng thật đáng nhớ.",
  ],
];
let lastFortune = -1;
$("#drawFortune").addEventListener("click", () => {
  let next = Math.floor(Math.random() * fortunes.length);
  if (lastFortune !== -1) {
    next = Math.floor(Math.random() * (fortunes.length - 1));
    if (next >= lastFortune) next++;
  }
  lastFortune = next;
  const [label, title, message] = fortunes[next];
  $("#fortuneLabel").textContent = label;
  $("#fortuneTitle").textContent = title;
  $("#fortuneText").textContent = message;
  $("#drawFortune").textContent = "Bốc thêm quẻ 🧧";
  const envelope = $("#fortuneEnvelope");
  envelope.classList.remove("envelope-shake");
  void envelope.offsetWidth;
  envelope.classList.add("envelope-shake");
  confetti(35);
});
const giftStates = [
  [
    "🎁",
    "1.000.000.000₫",
    "Một món quà có vẻ rất hào phóng. Bấm thử xem!",
    "Nhận ngay 1 tỷ 💸",
  ],
  ["🤔", "1.000.000.000₫", "Ủa sao chị kiu hong nhận mò", "Ấn coi cho biết"],
  [
    "🧮",
    "Đang kiểm tra…",
    "Hệ thống đang lục tung ví của người gửi.",
    "Kiểm tra tiếp",
  ],
  ["😅", "0₫", "Thông báo: Tài khoản không đủ số dư!", "J kì?"],
  [
    "💌",
    "Tình bạn vô giá!",
    "Tiền bạc có hạn, tình bạn vô giá. Chúc anh chị tiền vào như nước, tình yêu không bao giờ cạn!",
    "Đọc lời chúc thật lòng ♥",
  ],
];
let step = 0;
function renderGift() {
  const [icon, amt, msg, btn] = giftStates[step];
  $("#giftGraphic").textContent = icon;
  $("#giftAmount").textContent = amt;
  $("#giftText").textContent = msg;
  $("#giftBtn").textContent = btn;
  $("#giftReset").hidden = step === 0;
}
$("#giftBtn").addEventListener("click", () => {
  if (step === giftStates.length - 1) {
    $("#wish").scrollIntoView();
    return;
  }
  step++;
  renderGift();
  if (step === 4) confetti(75);
});
$("#giftReset").addEventListener("click", () => {
  step = 0;
  renderGift();
});
const canvas = $("#confetti"),
  ctx = canvas.getContext("2d");
let particles = [],
  raf = 0;
const colors = [
  "#d63e37",
  "#f9cf45",
  "#f5a9bd",
  "#b7d59b",
  "#fff8e6",
  "#46a2cf",
];
function resize() {
  const d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * d;
  canvas.height = innerHeight * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}
window.addEventListener("resize", resize);
resize();
function confetti(count) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i++)
    particles.push({
      x: innerWidth * (0.15 + Math.random() * 0.7),
      y: -Math.random() * 180,
      vx: (Math.random() - 0.5) * 8,
      vy: 1 + Math.random() * 6,
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.24,
      w: 5 + Math.random() * 9,
      h: 6 + Math.random() * 13,
      c: colors[i % colors.length],
    });
  if (!raf) raf = requestAnimationFrame(draw);
}
function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.035;
    p.rot += p.vr;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.c;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }
  particles = particles.filter((p) => p.y < innerHeight + 30);
  if (particles.length) raf = requestAnimationFrame(draw);
  else raf = 0;
}
$("#celebrate").addEventListener("click", () => {
  confetti(180);
  $("#celebrationMessage").textContent = "HAPPY WEDDING, LINH & THỊNH! ♥";
});
const music = $("#backgroundMusic"),
  musicBtn = $("#music");
music.src = "music.mp3";
music.volume = 0.55;
musicBtn.hidden = false;
musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.setAttribute("aria-pressed", "true");
      musicBtn.setAttribute("aria-label", "Tắt nhạc nền");
      musicBtn.querySelector("span").textContent = "Nhạc: bật";
    } catch (e) {
      musicBtn.querySelector("span").textContent = "Không phát được";
    }
  } else {
    music.pause();
    musicBtn.setAttribute("aria-pressed", "false");
    musicBtn.setAttribute("aria-label", "Bật nhạc nền");
    musicBtn.querySelector("span").textContent = "Nhạc: tắt";
  }
});
// Hiệu ứng âm thanh
let audioCtx;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  return audioCtx;
}

// Tiếng ting khi bốc quẻ
function playFortuneSound() {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(1200, ctx.currentTime);

  gain.gain.setValueAtTime(0.25, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.6);
}

// Tiếng pháo giấy
function playConfettiSound() {
  const ctx = getAudioContext();

  for (let i = 0; i < 10; i++) {
    const delay = i * 0.08;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate);

    const data = buffer.getChannelData(0);

    for (let j = 0; j < data.length; j++) {
      data[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / data.length, 3);
    }

    const source = ctx.createBufferSource();
    const gain = ctx.createGain();

    source.buffer = buffer;
    gain.gain.value = 0.35;

    source.connect(gain);
    gain.connect(ctx.destination);

    source.start(ctx.currentTime + delay);
  }
}

// Gắn âm thanh vào hai nút
document
  .getElementById("drawFortune")
  .addEventListener("click", playFortuneSound);

document
  .getElementById("celebrate")
  .addEventListener("click", playConfettiSound);

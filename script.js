/* ========================= */
/* JAVASCRIPT FILE (script.js) */
const nameInput = document.getElementById('nameInput');
const msg = document.getElementById('msg');
const updateBtn = document.getElementById('updateBtn');
const resetBtn = document.getElementById('resetBtn');
const previewName = document.getElementById('previewName');
const previewText = document.getElementById('previewText');
const playBtn = document.getElementById('playBtn');
const shareBtn = document.getElementById('shareBtn');
const previewEmoji = document.getElementById('previewEmoji');


function render() {
const name = nameInput.value.trim() || 'เพื่อน';
previewName.textContent = name;
previewText.textContent = msg.value;
}


updateBtn.addEventListener('click', () => {
render();
triggerCelebration();
});


resetBtn.addEventListener('click', () => {
msg.value = 'สุขสันต์วันเกิด! 🎂\nขอให้มีความสุขมาก ๆ สมหวังทุกประการ สุขภาพแข็งแรง และมีรอยยิ้มในทุก ๆ วัน ✨';
nameInput.value = '';
render();
});


shareBtn.addEventListener('click', async () => {
const text = `ถึง ${previewName.textContent}\n\n${previewText.textContent}`;
await navigator.clipboard.writeText(text);
alert('คัดลอกข้อความแล้ว!');
});


function playMelody() {
const ctx = new (window.AudioContext || window.webkitAudioContext)();
const now = ctx.currentTime;
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.connect(gain);
gain.connect(ctx.destination);
gain.gain.value = 0.1;
osc.type = 'sine';
const notes = [523, 587, 659, 698, 784];
let t = now;
notes.forEach((n) => {
osc.frequency.setValueAtTime(n, t);
t += 0.25;
});
osc.start(now);
osc.stop(t);
}


function triggerCelebration() {
playMelody();
const confetti = document.getElementById('confetti');
const ctx = confetti.getContext('2d');
confetti.width = confetti.clientWidth;
confetti.height = confetti.clientHeight;
const pieces = Array.from({ length: 100 }).map(() => ({
x: Math.random() * confetti.width,
y: Math.random() * confetti.height - confetti.height,
color: `hsl(${Math.random() * 360}, 100%, 70%)`,
size: Math.random() * 6 + 4,
speed: Math.random() * 3 + 2,
}));
function draw() {
ctx.clearRect(0, 0, confetti.width, confetti.height);
pieces.forEach((p) => {
ctx.fillStyle = p.color;
ctx.fillRect(p.x, p.y, p.size, p.size);
p.y += p.speed;
if (p.y > confetti.height) p.y = -10;
});
requestAnimationFrame(draw);
}
draw();
}


playBtn.addEventListener('click', triggerCelebration);
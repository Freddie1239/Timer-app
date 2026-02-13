let elapsed    = 0;
let intervalId = null;
let running    = false;

const display  = document.getElementById('time-display');
const btnStart = document.getElementById('btn-start');
const btnPause = document.getElementById('btn-pause');
const btnReset = document.getElementById('btn-reset');

function formatTime(secs) {
  const h  = Math.floor(secs / 3600);
  const m  = Math.floor((secs % 3600) / 60);
  const s  = secs % 60;
  const ss = String(s).padStart(2, '0');
  if (h > 0) return `-${h}:${String(m).padStart(2,'00')}:${ss}`;
  return `-${m}:${ss}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsed);
}

function startTimer() {
  if (running) return;
  running    = true;
  intervalId = setInterval(() => { elapsed++; updateDisplay(); }, 1000);
  display.className = 'running';
  btnStart.disabled = true;
  btnPause.disabled = false;
}

function pauseTimer() {
  if (!running) return;
  running = false;
  clearInterval(intervalId);
  display.className = 'paused';
  btnStart.disabled = false;
  btnPause.disabled = true;
}

function resetTimer() {
  running = false;
  clearInterval(intervalId);
  elapsed           = 0;
  display.className = '';
  btnStart.disabled = false;
  btnPause.disabled = true;
  updateDisplay();
}

btnStart.addEventListener('click', startTimer);
btnPause.addEventListener('click', pauseTimer);
btnReset.addEventListener('click', resetTimer);

updateDisplay();
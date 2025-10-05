// Select elements
const display = document.getElementById('display');
const toggleBtn = document.getElementById('toggleBtn');
const clearBtn = document.getElementById('clearBtn');

let hours = 0, minutes = 0, seconds = 0;
let timer = null;
let isRunning = false;

// Update the display format
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  display.textContent = `${h}:${m}:${s}`;
}

// Start counting
function startTimer() {
  timer = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }, 1000);
}

// Toggle between Start and Stop
toggleBtn.addEventListener('click', function() {
  if (!isRunning) {
    startTimer();
    isRunning = true;
    toggleBtn.textContent = "stop";
  } else {
    clearInterval(timer);
    isRunning = false;
    toggleBtn.textContent = "start";
  }
});

// Clear and reset the timer
clearBtn.addEventListener('click', function() {
  clearInterval(timer);
  isRunning = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  updateDisplay();
  toggleBtn.textContent = "start";
});

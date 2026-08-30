const timer = document.querySelector('#timer');
const status = document.querySelector('#status');
let secondsRemaining = 60;

function renderTimer() {
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  timer.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

const countdown = setInterval(() => {
  secondsRemaining -= 1;
  renderTimer();

  if (secondsRemaining === 0) {
    clearInterval(countdown);
    timer.classList.add('finished');
    status.textContent = "Time's up.";
  }
}, 1000);

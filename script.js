window.onload = function () {
  let totalTime = 60 * 60; // 1 hour in seconds
  let timeLeft = totalTime;
  let interval = null;

  const timerDisplay = document.getElementById('timer');
  const messageDisplay = document.getElementById('message');

  function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  function startTimer() {
    if (interval !== null) return; // already running
    messageDisplay.textContent = '';
    interval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
      } else {
        clearInterval(interval);
        interval = null;
        messageDisplay.textContent = "time over";
      }
    }, 1000);
  }

  function pauseTimer() {
    clearInterval(interval);
    interval = null;
  }

  function resetTimer() {
    pauseTimer();
    timeLeft = totalTime;
    updateDisplay();
    messageDisplay.textContent = '';
  }

  // Expose functions to global scope
  window.startTimer = startTimer;
  window.pauseTimer = pauseTimer;
  window.resetTimer = resetTimer;

  updateDisplay(); // Show initial time
};

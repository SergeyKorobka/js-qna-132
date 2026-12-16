// Date.now() повертає поточний час у мілісекундах.
// setInterval повторює функцію, доки його не зупинити через clearInterval.

const countdownButtonEl = document.querySelector('.js-countdown-button');
const countdownEl = document.querySelector('.js-countdown');

/**
 * Після натискання запустіть п’ятисекундний відлік до початку події.
 * Збережіть час завершення через Date.now(). Щосекунди обчислюйте, скільки
 * секунд залишилося, та оновлюйте текст. На нулі зупиніть інтервал і покажіть
 * «Подія почалася!». Під час відліку кнопка має бути неактивною.
 */

// Додайте обробник, створіть час завершення та керуйте інтервалом.

// let intervalId;

countdownButtonEl.addEventListener('click', () => {
  const endTime = Date.now() + 5000;
  // clearInterval(intervalId);
  countdownButtonEl.disabled = true;

  const intervalId = setInterval(() => {
    const leftMs = (endTime - Date.now()) / 1000;
    const leftSec = Math.ceil(leftMs);

    countdownEl.textContent = leftSec;

    if (leftSec <= 0) {
      clearInterval(intervalId);
      countdownEl.textContent = 'Подія почалася!';
      countdownButtonEl.disabled = false;
    }
  }, 1000);
});

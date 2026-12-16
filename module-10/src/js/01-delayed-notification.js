// setTimeout запускає функцію один раз після заданої затримки.

const notificationButtonEl = document.querySelector('.js-notification-button');
const stopButtonEl = document.querySelector('.js-stop-button');
const notificationEl = document.querySelector('.js-notification');

/**
 * Після натискання кнопки одразу покажіть текст «Зберігаємо дані…».
 * Через 2 секунди замініть його на «Дані успішно збережено».
 * Поки очікуємо завершення таймера, кнопка має бути неактивною.
 */

// Додайте обробник натискання та заплануйте зміну повідомлення.

let timeoutId;

notificationButtonEl.addEventListener('click', () => {
  notificationEl.textContent = 'Зберігаємо дані…';
  notificationButtonEl.disabled = true;

  timeoutId = setTimeout(() => {
    notificationEl.textContent = 'Дані успішно збережено';
    notificationButtonEl.disabled = false;
  }, 2000);
});

stopButtonEl.addEventListener('click', () => {
  clearTimeout(timeoutId);
  notificationButtonEl.disabled = false;
  notificationEl.textContent = 'Збереження зупинено';
});

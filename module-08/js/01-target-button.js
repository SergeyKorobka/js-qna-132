/** 🟢 Виводь в консоль `data-action` натиснутої кнопки.
 * Клік поза кнопкою ігноруй.
 *
 * Перевірка:
 * save → "save";
 * delete → "delete";
 * контейнер → без виводу. */

const actionsEl = document.querySelector('.js-actions');

// Додай один обробник на контейнер.

actionsEl.addEventListener('click', clickButtonHandler);

function clickButtonHandler(e) {
  const button = e.target.closest('button');

  if (!button) return;

  const action = button.getAttribute('data-action');
  console.log(action);
}

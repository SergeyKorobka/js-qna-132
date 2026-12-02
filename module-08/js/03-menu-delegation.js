/** 🟡
 * Реалізуй підсвічення активної кнопки:
 *
 * Одним обробником додавай `is-active` натиснутій кнопці меню й видаляй
 * клас із попередньої.
 * Клік поза кнопкою ігноруй.
 * Перевірка: активною залишається лише остання натиснута кнопка. */

const menuEl = document.querySelector('.js-menu');

// Додай делегування.

menuEl.addEventListener('click', e => {
  if (e.target.nodeName !== 'BUTTON') return;
  const button = e.target;

  const activeBtn = menuEl.querySelector('.is-active');
  if (activeBtn) {
    activeBtn.classList.remove('is-active');
  }

  button.classList.add('is-active');
});

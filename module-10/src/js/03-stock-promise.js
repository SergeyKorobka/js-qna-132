// Promise повідомляє про успішне завершення через resolve,
// а про помилку — через reject.

const product = {
  name: 'Бездротові навушники',
  quantity: 3,
};

const stockButtonEl = document.querySelector('.js-stock-button');
const stockResultEl = document.querySelector('.js-stock-result');

/**
 * Створіть функцію checkStock(product, requestedQuantity).
 * Вона повертає проміс і через 1 секунду перевіряє залишок товару.
 * Якщо товару достатньо, виконайте проміс із текстом
 * «Замовлення можна оформити». Інакше відхиліть проміс із помилкою
 * «Недостатньо товару».
 */

// Створіть функцію та обробник натискання.

function checkStock(product, requestedQuantity) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (product.quantity >= requestedQuantity) {
        resolve('Замовлення можна оформити');
      } else {
        reject(new Error('Недостатньо товару'));
      }
    }, 1000);
  });
}

stockButtonEl.addEventListener('click', () => {
  stockButtonEl.disabled = true;

  checkStock(product, 2)
    .then(res => {
      stockResultEl.textContent = res;
    })
    .catch(error => {
      stockResultEl.textContent = error.message;
    })
    .finally(() => {
      stockButtonEl.disabled = false;
    });
});

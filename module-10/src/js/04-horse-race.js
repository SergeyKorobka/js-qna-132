const horses = [
  { id: 1, name: 'Блискавка' },
  { id: 2, name: 'Комета' },
  { id: 3, name: 'Вітер' },
  { id: 4, name: 'Гроза' },
];

const betSelectEl = document.querySelector('.js-bet-select');
const raceButtonEl = document.querySelector('.js-race-button');
const raceStatusEl = document.querySelector('.js-race-status');
const raceResultEl = document.querySelector('.js-race-result');

/**
 * Створіть прості кінні перегони.
 *
 * 1. Заповніть select варіантами з масиву horses.
 * 2. Створіть runHorse(horse), яка повертає проміс. Кінь має фінішувати
 *    через випадковий час від 1 до 4 секунд, а проміс — виконатися з horse.
 * 3. Після натискання кнопки запустіть усіх коней одночасно.
 * 4. Через Promise.race() визначте переможця та порівняйте його id зі ставкою.
 * 5. Покажіть ім’я переможця й повідомте, чи зіграла ставка.
 * 6. Через Promise.all() дочекайтеся всіх коней, покажіть «Заїзд завершено»
 *    та знову зробіть кнопку активною.
 */

function createOptions(items) {
  betSelectEl.innerHTML = items
    .map(item => `<option value=${item.id}>${item.name}</option>`)
    .join('');
}

createOptions(horses);

function runHorse(horse) {
  const randomDelay = 1000 + Math.random() * 3000;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(horse);
    }, randomDelay);
  });
}

raceButtonEl.addEventListener('click', () => {
  const promiseHorses = horses.map(runHorse);

  Promise.race(promiseHorses).then(res => {
    const bet = betSelectEl.value;
    const betWon = Number(bet) === res.id;

    raceResultEl.textContent = betWon
      ? `Переміг ${res.name}, ставка зіграла`
      : `Переміг ${res.name}, ставка не зіграла`;

    console.log(res);
  });
});

// Створіть варіанти select і додайте обробник запуску перегонів.

// const p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve('Value p1');
//   }, 4000);
// });

// const p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve('Value p2');
//   }, 6000);
// });

// const p3 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     reject('Value p3');
//   }, 3000);
// });

// Promise.race([p1, p2, p3]).then(res => console.log(res));

// Promise.all([p1, p2, p3])
//   .then(res => console.log(res))
//   .catch(error => console.log(error));

// Promise.allSettled([p1, p2, p3]).then(res => console.log(res));

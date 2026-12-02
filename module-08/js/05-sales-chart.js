/**
 * Задача 5. Інтерактивний графік продажів із Chart.js
 *
 * Підключи Chart.js в index.html через CDN.
 * Масиви sales змінювати не потрібно.
 *
 *
 * Додавання даних з колекції та їх зміна.
 * 1. Реалізуй getChartData(period). Через map() і деструктуризацію створи
 *    масиви labels та values із sales[period] і поверни { labels, values }.
 *
 * 2. Отримай дані з getChartData для періоду "week" та за деструктуризуй labels та values,
 *    створи `new Chart(canvasEl, config)`: type "bar",
 *    labels, один dataset із назвою "Кількість продажів", values і кольором
 *    "#36a2eb". Для осі y встанови beginAtZero: true.
 *
 * 3. Одним click-обробником на periodsEl перемикай період за data-period.
 *    Для цього отримай дані функцією getChartData передавши в неї значення data-period з натиснутої кнопки
 *    Онови salesChart.data.labels, salesChart.data.datasets[0].data набору й виклич salesChart.update().
 *
 * 4. Перенеси клас is-active на вибрану кнопку.
 *
 * 5. Створи функцію calcTotal(values) яка буде підраховувати суму value і виводити значення
 * в .js-chart-summary в форматі `Продажів за період: [сума]`.
 */

const sales = {
  week: [
    { label: 'Пн', value: 12 },
    { label: 'Вт', value: 19 },
    { label: 'Ср', value: 8 },
    { label: 'Чт', value: 15 },
    { label: 'Пт', value: 22 },
  ],
  month: [
    { label: '1 тиждень', value: 74 },
    { label: '2 тиждень', value: 91 },
    { label: '3 тиждень', value: 83 },
    { label: '4 тиждень', value: 108 },
  ],
};

const periodsEl = document.querySelector('.js-periods');
const canvasEl = document.querySelector('#sales-chart');
const summaryEl = document.querySelector('.js-chart-summary');

// Створи діаграму, початковий підсумок і делегований обробник.

function getChartData(period) {
  const labels = sales[period].map(({ label }) => label);
  const values = sales[period].map(({ value }) => value);

  return { labels, values };
}

const { labels, values } = getChartData('week');

const config = {
  type: 'bar',
  data: {
    labels,
    datasets: [
      {
        label: 'Кількість продажів',
        data: values,
        backgroundColor: '#36a2eb',
      },
    ],
  },
  options: {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
};

const chart = new Chart(canvasEl, config);

periodsEl.addEventListener('click', e => {
  if (e.target.nodeName !== 'BUTTON') return;
  const button = e.target;

  const action = button.getAttribute('data-period');

  const { labels, values } = getChartData(action);

  chart.data.labels = labels;
  chart.data.datasets[0].data = values;
  chart.update();

  const activeBtn = document.querySelector('.is-active');

  if (activeBtn) {
    activeBtn.classList.remove('is-active');
  }

  button.classList.add('is-active');
  summaryEl.textContent = `Продажів за період: ${calcTotal(values)}`;
});

function calcTotal(values) {
  return values.reduce((acc, value) => acc + value, 0);
}

summaryEl.textContent = `Продажів за період: ${calcTotal(values)}`;

modalBtn.addEventListener('click', () => {
  // modal + is-open

  window.addEventListener('keydown', () => {
    // якщо клік на esc
    // modal - is-open
  });
});

modalCloseBtn.addEventListener('click', () => {
  // modal - is-open
});

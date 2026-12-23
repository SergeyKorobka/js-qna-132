import { getProductsByQuery } from './js/products-api';
// Реалізуйте основну логіку пошуку товарів у цьому файлі.
// getProductsByQuery('phone').then(data => console.log(data));

const refs = {
  form: document.querySelector('.search-form'),
  loader: document.querySelector('.loader'),
  message: document.querySelector('.message'),
  productList: document.querySelector('.product-list'),
};

// render-functions.js
const showLoader = () => {
  refs.loader.classList.remove('is-hidden');
};
const hideLoader = () => {
  refs.loader.classList.add('is-hidden');
};
const clearResults = () => {
  refs.productList.innerHTML = '';
  refs.message.innerHTML = '';
};
const createProductsMarkup = products => {
  return products
    .map(
      ({ title, price, rating, thumbnail }) => `<li class="product-card">
  <img src="${thumbnail}" alt="${title}" />
  <div class="product-info">
    <h2>${title}</h2>
    <p>Ціна: $${price}</p>
    <p>Рейтинг: ${rating}</p>
  </div>
</li>`
    )
    .join('');
};

// main.js
const handleSubmit = event => {
  event.preventDefault();
  const formData = new FormData(event.target);

  const query = formData.get('query').trim();

  if (query === '') {
    refs.message.textContent = 'Введіть назву товару';
    return;
  }

  showLoader();
  clearResults();

  getProductsByQuery(query)
    .then(({ products }) => {
      if (products.length === 0) {
        refs.message.textContent = 'Товарів за вашим запитом не знайдено';
      } else {
        const markup = createProductsMarkup(products);
        refs.productList.innerHTML = markup;
      }
    })
    .catch(error => {
      console.log(error);
      refs.message.textContent =
        'Не вдалося завантажити товари. Спробуйте ще раз';
    })
    .finally(hideLoader); // ()=>hideLoader()
};

refs.form.addEventListener('submit', handleSubmit);

// Створіть функцію HTTP-запиту в цьому файлі: спочатку через fetch, потім через Axios.
import axios from 'axios';
const BASE_URL = 'https://dummyjson.com/products/search';

export const getProductsByQuery = query => {
  // fetch(`${BASE_URL}?q=${query}&limit=8&delay=1000`)
  // fetch
  // const params = new URLSearchParams({
  //   q: query,
  //   limit: 8,
  //   // delay: 1000,
  // });
  // return fetch(`${BASE_URL}?${params}`).then(response => {
  //   if (!response.ok) {
  //     throw new Error(`HTTP error: ${response.status}`);
  //   }
  //   return response.json();
  // });

  // axios
  return axios
    .get(BASE_URL, {
      params: {
        q: query,
        limit: 8,
        // delay: 1000,
      },
    })
    .then(response => response.data);
};

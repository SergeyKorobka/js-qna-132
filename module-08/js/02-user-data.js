/** 🟢 Дістань з обʼєкта user за допомогою деструктуризації властивості:
 * `name` зі зміною назви на `userName`,
 * `email`
 * та відсутню `role` зі значенням "guest".
 *
 * Перевірка: Олена; olena@example.com; guest. */

// Деструктуризуй об'єкт і виведи три значення.

const user = { name: 'Олена', email: 'olena@example.com' };

const { name: userName, email, role = 'guest' } = user;

console.log(userName);

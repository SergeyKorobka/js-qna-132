export function saveEvents(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function loadEvents(key) {
  const savedData = localStorage.getItem(key);

  if (!savedData) {
    return [];
  }

  try {
    return JSON.parse(savedData);
  } catch (error) {
    console.log('Сталася помилка під час парсу savedData', error);
    return [];
  }
}

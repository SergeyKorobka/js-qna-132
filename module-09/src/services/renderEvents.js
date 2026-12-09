import { refs } from '../refs';

function createEventsMarkup(items) {
  if (items.length === 0) {
    return '<li class="event-item">Додайте нову подію</li>';
  }

  return items
    .map(
      ({ id, title, date }) => `<li class='event-item'>
    <h3>${title}</h3>
    <p>${date}</p>
    <button type="button" data-id=${id}>X</button>
    </li>`
    )
    .join('');
}

export function renderEvents(events) {
  refs.eventList.innerHTML = createEventsMarkup(events);
}

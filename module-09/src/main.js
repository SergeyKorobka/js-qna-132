import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import { saveEvents, loadEvents } from './services/apiStorage';
import { renderEvents } from './services/renderEvents';
import { STORAGE_KEY } from './constants/storage-keys';
import { refs } from './refs';

let events = loadEvents(STORAGE_KEY);

renderEvents(events);

const fp = flatpickr(refs.dateInput, {
  enableTime: true,
  time_24hr: true,
  dateFormat: 'Y-m-d H:i',
  minDate: 'today',
});

refs.form.addEventListener('submit', onSubmit);
refs.eventList.addEventListener('click', onRemoveBtn);

function onSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const title = formData.get('title').trim();
  const date = formData.get('date');

  if (title === '' || date === '') {
    alert('Потрібно ввести назву події та обрати час');
  }

  const newEvent = {
    id: Date.now(),
    title,
    date,
  };

  events.push(newEvent);

  saveEvents(STORAGE_KEY, events);

  renderEvents(events);

  e.target.reset();
  fp.clear();
}

function onRemoveBtn(e) {
  if (e.target.nodeName !== 'BUTTON') {
    return;
  }

  const btn = e.target;

  const eventId = btn.getAttribute('data-id');

  events = events.filter(({ id }) => id !== Number(eventId));

  renderEvents(events);
  saveEvents(STORAGE_KEY, events);
}

import throttle from 'lodash.throttle';
import '../css/styles.css';

const form = document.querySelector('.feedback-form');
const STORAGE_KEY = 'feedback-form-state';

const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY));

if (savedState) {
  form.elements.email.value = savedState.email || '';
  form.elements.message.value = savedState.message || '';
}

const saveFormState = () => {
  const formData = {
    email: form.elements.email.value,
    message: form.elements.message.value,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
};

form.addEventListener('input', throttle(saveFormState, 500));

form.addEventListener('submit', event => {
  event.preventDefault();

  const formData = {
    email: form.elements.email.value,
    message: form.elements.message.value,
  };

  console.log(formData);
  localStorage.removeItem(STORAGE_KEY);
  form.reset();
});
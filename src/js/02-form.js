const STORAGE_KEY = 'feedback-form-state';

const feedbackForm = document.querySelector('.feedback-form');

let formData = {
  email: '',
  message: '',
};

// Sayfa açıldığında kayıtlı verileri yükle
const savedData = localStorage.getItem(STORAGE_KEY);

if (savedData) {
  formData = JSON.parse(savedData);

  feedbackForm.elements.email.value = formData.email || '';
  feedbackForm.elements.message.value = formData.message || '';
}

// Form alanlarındaki değişiklikleri takip et
feedbackForm.addEventListener('input', event => {
  formData.email = feedbackForm.elements.email.value.trim();
  formData.message = feedbackForm.elements.message.value.trim();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

// Form gönderildiğinde
feedbackForm.addEventListener('submit', event => {
  event.preventDefault();

  const email = feedbackForm.elements.email.value.trim();
  const message = feedbackForm.elements.message.value.trim();

  if (!email || !message) {
    alert('Please fill in all fields!');
    return;
  }

  console.log({
    email,
    message,
  });

  localStorage.removeItem(STORAGE_KEY);

  feedbackForm.reset();

  formData = {
    email: '',
    message: '',
  };
});
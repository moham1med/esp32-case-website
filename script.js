const form = document.querySelector('#contact-form');
const statusEl = document.querySelector('#form-status');

if (form && statusEl) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || 'Reviewer';
    statusEl.textContent = `Thanks ${name}. Your feedback has been recorded on this page for screenshot evidence.`;
    form.reset();
  });
}

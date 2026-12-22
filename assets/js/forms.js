/* Consultation form validation and provider submission handler */
import { validateConsultationForm } from './validation.js?v=20261222b';

export function initForms() {
  const form = document.querySelector('#consultation-form');
  if (!form) return;

  const status = form.querySelector('#form-status');

  const setFieldError = (fieldName, message) => {
    const field = form.elements.namedItem(fieldName);
    const error = form.querySelector(`#${fieldName}-error`);
    if (!field || !error) return;

    if (message) {
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', `${fieldName}-error`);
      error.textContent = message;
      error.hidden = false;
    } else {
      field.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
      error.textContent = '';
      error.hidden = true;
    }
  };

  const getData = () => ({
    firstName: form.elements.firstName.value,
    lastName: form.elements.lastName.value,
    email: form.elements.email.value,
    phone: form.elements.phone.value,
    inquiryType: form.elements.inquiryType.value,
    message: form.elements.message.value
  });

  const clearStatus = () => {
    status.hidden = true;
    status.textContent = '';
    status.className = 'form-status';
  };

  form.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('blur', () => {
      const data = getData();
      const result = validateConsultationForm(data);
      setFieldError(field.name, result.errors[field.name] || '');
    });

    field.addEventListener('input', () => {
      if (field.classList.contains('is-invalid')) {
        const result = validateConsultationForm(getData());
        setFieldError(field.name, result.errors[field.name] || '');
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearStatus();

    if (form.elements.website && form.elements.website.value) {
      status.textContent = 'Submission could not be completed. Please try the WhatsApp consultation option.';
      status.className = 'form-status form-status-error';
      status.hidden = false;
      return;
    }

    const result = validateConsultationForm(getData());
    const fieldNames = ['firstName', 'lastName', 'email', 'phone', 'inquiryType', 'message'];
    fieldNames.forEach((fieldName) => setFieldError(fieldName, result.errors[fieldName] || ''));

    if (!result.valid) {
      status.textContent = 'Please correct the highlighted fields before submitting.';
      status.className = 'form-status form-status-error';
      status.hidden = false;
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const data = getData();
    const number = (form.dataset.whatsappNumber || '').replace(/\D/g, '');
    if (!number) {
      status.textContent = 'The WhatsApp contact is unavailable. Please contact FORnSEC by email.';
      status.className = 'form-status form-status-error';
      status.hidden = false;
      return;
    }

    const message = [
      `Hello FORnSEC! My name is ${data.firstName.trim()} ${data.lastName.trim()}.`,
      `Service: ${data.inquiryType}`,
      `Email: ${data.email.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Message: ${data.message.trim()}`
    ].join('\n');
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    status.textContent = 'Opening WhatsApp. Please review and send your message there.';
    status.className = 'form-status form-status-success';
    status.hidden = false;
    window.location.assign(url);
  });
}

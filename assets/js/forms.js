/* Consultation form validation and provider submission handler */
import { validateConsultationForm } from './validation.js?v=20261215f';

export function initForms() {
  const form = document.querySelector('#consultation-form');
  if (!form) return;

  const status = form.querySelector('#form-status');
  const submitButton = form.querySelector('button[type="submit"]');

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

  form.addEventListener('submit', async (event) => {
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

    const endpoint = (form.dataset.submissionEndpoint || '').trim();
    if (!endpoint) {
      status.textContent = 'The secure submission service is not connected yet. Please use WhatsApp or email, or choose a provider as described below.';
      status.className = 'form-status form-status-error';
      status.hidden = false;
      return;
    }

    let submissionUrl;
    try {
      submissionUrl = new URL(endpoint, window.location.href);
    } catch (error) {
      console.error('Configured consultation endpoint is invalid:', error);
      status.textContent = 'The configured submission service address is invalid.';
      status.className = 'form-status form-status-error';
      status.hidden = false;
      return;
    }

    const isLocalDevelopment = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    const isSameOrigin = submissionUrl.origin === window.location.origin;
    if (
      submissionUrl.username ||
      submissionUrl.password ||
      (!isLocalDevelopment && window.location.protocol !== 'https:') ||
      (submissionUrl.protocol !== 'https:' && !(isLocalDevelopment && isSameOrigin))
    ) {
      status.textContent = 'The configured submission service must use HTTPS.';
      status.className = 'form-status form-status-error';
      status.hidden = false;
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';

    try {
      const response = await fetch(submissionUrl.href, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        credentials: 'omit',
        redirect: 'error',
        body: JSON.stringify(getData())
      });

      if (!response.ok) throw new Error(`Submission failed with status ${response.status}`);

      form.reset();
      Object.keys(result.errors).forEach((fieldName) => setFieldError(fieldName, ''));
      status.textContent = 'Thank you. Your consultation request was submitted successfully.';
      status.className = 'form-status form-status-success';
      status.hidden = false;
    } catch (error) {
      console.error('Consultation form submission failed:', error);
      status.textContent = 'Submission could not be confirmed. Please try WhatsApp or email, or try again later.';
      status.className = 'form-status form-status-error';
      status.hidden = false;
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Submit Consultation Request';
    }
  });
}

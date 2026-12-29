/* ==========================================================================
   CLIENT-SIDE FORM VALIDATION
   Accessible inline error states for the Contact & Enquiry form
   ========================================================================== */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{7,18}$/;

export function setFieldError(input, message) {
  if (!input) return;
  const errorEl = document.getElementById(`${input.id}-error`);
  if (message) {
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
    if (errorEl) errorEl.textContent = message;
  } else {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
  }
}

export function validateField(input, rules = {}) {
  if (!input) return true;
  const value = String(input.value || '').trim();

  if (rules.required && !value) {
    setFieldError(input, rules.requiredMessage || 'This field is required.');
    return false;
  }

  if (value && rules.minLength && value.length < rules.minLength) {
    setFieldError(input, `Please enter at least ${rules.minLength} characters.`);
    return false;
  }

  if (value && rules.email && !EMAIL_REGEX.test(value)) {
    setFieldError(input, 'Please enter a valid email address.');
    return false;
  }

  if (value && rules.phone && !PHONE_REGEX.test(value)) {
    setFieldError(input, 'Please enter a valid phone number.');
    return false;
  }

  setFieldError(input, '');
  return true;
}

export function validateFormRules(form, fieldConfigs) {
  let firstInvalid = null;
  let allValid = true;

  fieldConfigs.forEach(({ name, rules }) => {
    const input = form.elements[name];
    const ok = validateField(input, rules);
    if (!ok) {
      allValid = false;
      if (!firstInvalid && input) firstInvalid = input;
    }
  });

  if (firstInvalid) firstInvalid.focus();
  return allValid;
}

export function attachLiveValidation(form, fieldConfigs) {
  fieldConfigs.forEach(({ name, rules }) => {
    const input = form.elements[name];
    if (!input) return;
    input.addEventListener('blur', () => validateField(input, rules));
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        validateField(input, rules);
      }
    });
  });
}

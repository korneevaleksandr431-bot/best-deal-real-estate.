let contactTouched = false;
function validateContact(showError = contactTouched) {
  const field = document.querySelector('#reply');
  const method = document.querySelector('#replyMethod').value;
  const value = field.value.trim();
  const valid = method === 'email' ? BestDealValidation.isEmail(value) : BestDealValidation.isPhone(value);
  const message = !value ? t('contactRequired') : valid ? '' : t(method === 'email' ? 'emailInvalid' : 'phoneInvalid');
  field.setCustomValidity(message);
  field.setAttribute('aria-invalid', String(Boolean(showError && message)));
  document.querySelector('#replyError').textContent = showError ? message : '';
  return !message;
}
function refreshContactForm() {
  const field = document.querySelector('#reply');
  const email = document.querySelector('#replyMethod').value === 'email';
  field.type = email ? 'email' : 'tel';
  field.inputMode = email ? 'email' : 'tel';
  field.maxLength = email ? 254 : 40;
  field.placeholder = email ? 'name@example.com' : '+382 67 123 456';
  document.querySelector('#replyLabel').textContent = t(email ? 'emailLabel' : 'phoneLabel');
  document.querySelector('#replyHint').textContent = t(email ? 'emailHint' : 'phoneHint');
  document.querySelector('#formatNote').textContent = t('formatNote');
  validateContact();
}
function setupContactForm() {
  const form = document.querySelector('#request');
  const field = document.querySelector('#reply');
  const method = document.querySelector('#replyMethod');
  let previousMethod = method.value;
  method.addEventListener('change', () => {
    if ((method.value === 'email') !== (previousMethod === 'email')) field.value = '';
    previousMethod = method.value;
    contactTouched = false;
    document.querySelector('#formResult').textContent = '';
    refreshContactForm();
  });
  field.addEventListener('input', () => {
    validateContact();
    document.querySelector('#formResult').textContent = '';
  });
  field.addEventListener('blur', () => {
    field.value = field.value.trim();
    contactTouched = true;
    validateContact();
  });
  field.addEventListener('invalid', () => {
    contactTouched = true;
    validateContact(true);
  });
  form.addEventListener('reset', () => {
    contactTouched = false;
    setTimeout(() => { previousMethod = method.value; refreshContactForm(); }, 0);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    field.value = field.value.trim();
    contactTouched = true;
    if (!validateContact(true) || !form.reportValidity()) return;
    document.querySelector('#formResult').textContent = t('success');
    form.reset();
  });
}

/* Test sürüşü formu: alanları kontrol eder, hataları ilgili alanın altında gösterir. */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('test-drive-form');
  if (!form) return;

  const vehicleSelect = document.getElementById('vehicle-choice');
  const successPanel = document.getElementById('success-panel');
  const dateInput = document.getElementById('preferred-date');
  const fields = {
    firstName: document.getElementById('first-name'),
    lastName: document.getElementById('last-name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    vehicle: vehicleSelect,
    city: document.getElementById('city'),
    date: dateInput,
    consent: document.getElementById('consent')
  };

  VEHICLES.forEach((vehicle) => {
    const option = document.createElement('option');
    option.value = vehicle.id;
    option.textContent = `${vehicle.modelYear} ${vehicle.brand} ${vehicle.model} — ${vehicle.edition}`;
    vehicleSelect.appendChild(option);
  });

  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;

  const requestedModel = new URLSearchParams(window.location.search).get('model');
  if (requestedModel && getVehicleById(requestedModel)) vehicleSelect.value = requestedModel;

  const errors = {
    firstName: document.getElementById('first-name-error'),
    lastName: document.getElementById('last-name-error'),
    email: document.getElementById('email-error'),
    phone: document.getElementById('phone-error'),
    vehicle: document.getElementById('vehicle-error'),
    city: document.getElementById('city-error'),
    date: document.getElementById('date-error'),
    consent: document.getElementById('consent-error')
  };

  function normalizedPhone(value) {
    let digits = value.replace(/\D/g, '');
    if (digits.startsWith('90') && digits.length === 12) digits = digits.slice(2);
    if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1);
    return digits;
  }

  function validateField(name) {
    const field = fields[name];
    let message = '';
    const value = typeof field.value === 'string' ? field.value.trim() : field.value;

    if (name === 'firstName' || name === 'lastName') {
      if (!value) message = 'Bu alan zorunludur.';
      else if (value.length < 2) message = 'En az 2 karakter girilmelidir.';
      else if (!/^[\p{L}\p{M} .'-]+$/u.test(value)) message = 'Lütfen geçerli bir isim gir.';
    } else if (name === 'email') {
      if (!value) message = 'E-posta adresi zorunludur.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = 'Geçerli bir e-posta adresi gir.';
    } else if (name === 'phone') {
      const phone = normalizedPhone(value);
      if (!value) message = 'Telefon numarası zorunludur.';
      else if (!/^5\d{9}$/.test(phone)) message = '05XX XXX XX XX biçiminde geçerli bir cep telefonu gir.';
    } else if (name === 'vehicle' || name === 'city') {
      if (!value) message = 'Lütfen listeden bir seçim yap.';
    } else if (name === 'date') {
      if (!value) message = 'Bir tarih seçmelisin.';
      else if (value < localToday) message = 'Geçmiş bir tarih seçilemez.';
    } else if (name === 'consent' && !field.checked) {
      message = 'Devam etmek için onay kutusunu işaretlemelisin.';
    }

    if (errors[name]) errors[name].textContent = message;
    if (field.type !== 'checkbox') field.classList.toggle('is-invalid', Boolean(message));
    return !message;
  }

  Object.keys(fields).forEach((name) => {
    const field = fields[name];
    const eventName = field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'input';
    field.addEventListener(eventName, () => validateField(name));
    if (eventName !== 'change') field.addEventListener('blur', () => validateField(name));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formError = document.getElementById('form-error');
    formError.textContent = '';
    const validity = Object.keys(fields).map(validateField);
    const firstInvalid = Object.keys(fields).find((name, index) => !validity[index]);

    if (firstInvalid) {
      fields[firstInvalid].focus();
      formError.textContent = 'Lütfen işaretli alanları kontrol et.';
      return;
    }

    const chosenVehicle = getVehicleById(vehicleSelect.value);
    document.getElementById('success-name').textContent = `${fields.firstName.value.trim()}!`;
    document.getElementById('success-message').textContent = `${chosenVehicle.brand} ${chosenVehicle.model} için ${dateInput.value} tarihli örnek test sürüşü talebin oluşturuldu. Bu demo kayıt sunucuya gönderilmedi.`;
    form.hidden = true;
    successPanel.hidden = false;
    successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('new-request').addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    successPanel.hidden = true;
    Object.keys(errors).forEach((name) => { errors[name].textContent = ''; });
    Object.values(fields).forEach((field) => field.classList.remove('is-invalid'));
    form.querySelector('input').focus();
  });
});

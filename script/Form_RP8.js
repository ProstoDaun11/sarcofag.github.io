const form = document.querySelector('.story-form');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameField = form.name.closest('.field');
  const nameError = nameField.querySelector('.form__error');
  const surnameField = form.surname.closest('.field');
  const surnameError = surnameField.querySelector('.form__error');
  const emailField = form.email.closest('.field');
  const emailError = emailField.querySelector('.form__error');
  const phoneField = form.phone.closest('.field');
  const phoneError = phoneField.querySelector('.form__error');
  const passwordField = form.password.closest('.field');
  const passwordError = passwordField.querySelector('.form__error');
  const confirmField = form.password_confirm.closest('.field');
  const confirmError = confirmField.querySelector('.form__error');

  const nameValue = form.name.value.trim();
  const surnameValue = form.surname.value.trim();
  const emailValue = form.email.value.trim();
  const phoneValue = form.phone.value.trim();
  const passwordValue = form.password.value;
  const confirmValue = form.password_confirm.value;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+[1-9][\d\s\-()]{8,16}$/;

  const latin = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const latin_and_symbols = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-";
  const num = "0123456789";

  let isValid = true;
  let hasnum = false;

  if (nameValue.length < 2 || nameValue.length > 30) {
    nameField.classList.add('field--invalid');
    nameError.textContent = 'Enter the name (min 2, max 30 symb.)';
    isValid = false;
  } else {
    for (let i=0; i < nameValue.length; i++){
      if(!latin.includes(nameValue[i])){
        nameError.textContent = 'Use 0nly latin laters';
        isValid = false;
      } else{
        nameField.classList.remove('field--invalid');
        nameError.textContent = '';
      }
    }
  }

  if (surnameValue.length < 2 || surnameValue.length > 30) {
    surnameField.classList.add('field--invalid');
    surnameError.textContent = 'Enter the surname (min 2, max 30 symb.)';
    isValid = false;
  } else {
    for (let i=0; i < surnameValue.length; i++){
      if(!latin_and_symbols.includes(surnameValue[i])){
        surnameError.textContent = 'Use 0nly latin laters';
        isValid = false;
      } else{
        surnameField.classList.remove('field--invalid');
        surnameError.textContent = '';
      }
    }
  }

  if (!emailRegex.test(emailValue)) {
    emailField.classList.add('field--invalid');
    emailError.textContent = 'Enter the correct email';
    isValid = false;
  } else {
    emailField.classList.remove('field--invalid');
    emailError.textContent = '';
  }

  if (!phoneRegex.test(phoneValue)) {
    phoneField.classList.add('field--invalid');
    phoneError.textContent = 'Enter the correct phone number';
    isValid = false;
  } else {
    phoneField.classList.remove('field--invalid');
    phoneError.textContent = '';
  }

  if (passwordValue.length < 8 || passwordValue.includes(" ")) {
    passwordField.classList.add('field--invalid');
    passwordError.textContent = 'Password: min 8 symbols';
    isValid = false;
  } else {
    for (let i = 0; i < passwordValue.length; i++){
      if (num.includes(passwordValue[i])){
        hasnum = true;
        passwordField.classList.remove('field--invalid');
        passwordError.textContent = '';
        break;
      }
      else {
        passwordField.classList.add('field--invalid');
        passwordError.textContent = 'Password: gde chislo?';
        isValid = false;
      }
    } 
  }

  if (confirmValue !== passwordValue || confirmValue.length < 8) {
    confirmField.classList.add('field--invalid');
    confirmError.textContent = 'Passwords do not match';
    isValid = false;
  } else {
    confirmField.classList.remove('field--invalid');
    confirmError.textContent = '';
  }

  if (!isValid) {
    form.querySelector('.field--invalid .field__input')?.focus();
    return;
  }
  const data = Object.fromEntries(new FormData(form).entries());
  console.log('REGISTER:', data);
});
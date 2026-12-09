const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = contactForm.elements.namedItem('name');
  const email = contactForm.elements.namedItem('email');
  const message = contactForm.elements.namedItem('message');

  if (!name.value.trim() || !email.value.includes('@') || !email.checkValidity() || !message.value.trim()) {
    contactStatus.textContent = 'Заполни все поля и проверь адрес электронной почты.';
    if (!name.value.trim()) {
      name.focus();
    } else if (!email.value.includes('@') || !email.checkValidity()) {
      email.focus();
    } else {
      message.focus();
    }
    return;
  }

  const destination = contactForm.dataset.email;
  const subject = encodeURIComponent('Сообщение с сайта');
  const body = encodeURIComponent(
    `Имя: ${name.value.trim()}\nEmail: ${email.value.trim()}\n\n${message.value.trim()}`,
  );

  contactStatus.textContent = 'Открываю почтовое приложение с готовым письмом.';
  window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
});

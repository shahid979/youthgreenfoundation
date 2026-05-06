const revealElements = document.querySelectorAll('.reveal');
const form = document.getElementById('registration-form');
const nav = document.querySelector('.nav-links');
const menuToggle = document.querySelector('.menu-toggle');

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < trigger) {
      element.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuToggle.classList.toggle('open');
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.textContent = 'Submitted';
    submitButton.disabled = true;
    form.reset();
    setTimeout(() => {
      submitButton.textContent = 'Send Registration';
      submitButton.disabled = false;
    }, 1800);
  });
}

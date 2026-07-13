document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('.case__toggle').forEach((btn) => {
  const body = btn.nextElementSibling;
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // close others
    document.querySelectorAll('.case__toggle').forEach((other) => {
      if (other !== btn) {
        other.setAttribute('aria-expanded', 'false');
        other.nextElementSibling.style.maxHeight = null;
      }
    });

    if (isOpen) {
      btn.setAttribute('aria-expanded', 'false');
      body.style.maxHeight = null;
    } else {
      btn.setAttribute('aria-expanded', 'true');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

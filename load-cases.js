const loadButtons = document.querySelectorAll('[data-load-button]');
for (const button of loadButtons) {
  button.addEventListener('click', () => {
    for (const option of loadButtons) {
      const selected = option === button;
      option.setAttribute('aria-pressed', String(selected));
      document.getElementById(option.getAttribute('aria-controls')).hidden = !selected;
    }
  });
}

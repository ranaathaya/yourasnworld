const modal = document.getElementById('bpsModal');
const openButton = document.getElementById('openBps');
const closeButtons = [document.getElementById('closeBps'), document.getElementById('closeBpsBottom')];

function openModal() {
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

openButton.addEventListener('click', openModal);
closeButtons.forEach((button) => button.addEventListener('click', closeModal));
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});
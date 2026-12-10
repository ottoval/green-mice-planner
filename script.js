const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const checkboxes = [...document.querySelectorAll('.check-item input')];
const progressText = document.getElementById('progressText');
const progressPercent = document.getElementById('progressPercent');
const progressFill = document.getElementById('progressFill');
const storageKey = 'greenMiceChecklistV1';

function updateProgress() {
  const completed = checkboxes.filter(box => box.checked).length;
  const percent = Math.round((completed / checkboxes.length) * 100);
  progressText.textContent = `${completed} dari ${checkboxes.length} selesai`;
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  localStorage.setItem(storageKey, JSON.stringify(checkboxes.map(box => box.checked)));
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    checkboxes.forEach((box, index) => box.checked = Boolean(saved[index]));
  } catch {
    localStorage.removeItem(storageKey);
  }
  updateProgress();
}

checkboxes.forEach(box => box.addEventListener('change', updateProgress));

document.getElementById('resetChecklist').addEventListener('click', () => {
  checkboxes.forEach(box => box.checked = false);
  updateProgress();
});

loadProgress();

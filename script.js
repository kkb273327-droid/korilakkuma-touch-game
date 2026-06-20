const scenes = {
  intro: document.querySelector('#introScene'),
  play: document.querySelector('#playScene'),
  error: document.querySelector('#errorScene'),
  love: document.querySelector('#loveScene'),
};

const startButton = document.querySelector('#startButton');
const petZone = document.querySelector('.pet-zone');
const customCursor = document.querySelector('.custom-cursor');
const reactionImage = document.querySelector('#reactionImage');
const pageOptions = new URLSearchParams(window.location.search);
let returnTimer;
let cursorHideTimer;

if (pageOptions.get('touch') === '1') {
  reactionImage.src = '코리락쿠마/터치 1.png';
  reactionImage.closest('.picture--love').classList.add('picture--love-portrait');
}

if (pageOptions.get('mobile') === '1') {
  document.body.classList.add('mobile-touch');
}

function showScene(name) {
  Object.entries(scenes).forEach(([sceneName, scene]) => {
    scene.classList.toggle('is-active', sceneName === name);
    scene.setAttribute('aria-hidden', sceneName === name ? 'false' : 'true');
  });
}

function reactToPet() {
  clearTimeout(returnTimer);
  showScene('love');
  returnTimer = setTimeout(() => showScene('play'), 1000);
}

function showTouchError() {
  clearTimeout(returnTimer);
  showScene('error');
  returnTimer = setTimeout(() => showScene('play'), 1000);
}

startButton.addEventListener('click', () => showScene('play'));
scenes.play.addEventListener('click', showTouchError);
petZone.addEventListener('click', (event) => {
  event.stopPropagation();
  reactToPet();
});
petZone.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    event.stopPropagation();
    reactToPet();
  }
});

document.addEventListener('mousemove', (event) => {
  customCursor.style.left = `${event.clientX}px`;
  customCursor.style.top = `${event.clientY}px`;
  customCursor.classList.add('is-visible');
});

document.addEventListener('pointerdown', (event) => {
  if (!document.body.classList.contains('mobile-touch') || event.pointerType !== 'touch') return;

  clearTimeout(cursorHideTimer);
  customCursor.style.left = `${event.clientX}px`;
  customCursor.style.top = `${event.clientY}px`;
  customCursor.classList.remove('is-tapping');
  void customCursor.offsetWidth;
  customCursor.classList.add('is-visible', 'is-tapping');

  cursorHideTimer = setTimeout(() => {
    customCursor.classList.remove('is-visible', 'is-tapping');
  }, 500);
});

document.addEventListener('mouseleave', () => customCursor.classList.remove('is-visible'));

showScene('intro');

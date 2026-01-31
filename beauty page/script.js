/* LIQUID CURSOR */
const cursor = document.querySelector('.liquid-cursor');
document.addEventListener('mousemove', e => {
  cursor.style.transform = `translate(${e.clientX - 14}px, ${e.clientY - 14}px)`;
});

/* AMBIENT SOUND */
const sound = document.getElementById('ambientSound');
const toggle = document.getElementById('soundToggle');
let playing = false;

toggle.addEventListener('click', () => {
  playing ? sound.pause() : sound.play();
  playing = !playing;
});

/* NAV SCROLL */
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const target = document.getElementById(link.dataset.target);
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

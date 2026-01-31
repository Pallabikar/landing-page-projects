const audio = document.getElementById("ambientAudio");
const btn = document.getElementById("audioBtn");
let isPlaying = false;

btn.onclick = () => {
  if (isPlaying) {
    audio.pause();
    btn.textContent = "🎧";
  } else {
    audio.play();
    btn.textContent = "🔊";
  }
  isPlaying = !isPlaying;
};

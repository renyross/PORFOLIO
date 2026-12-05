const motion = document.querySelector('.akaz-motion');
const copy = motion.querySelector('#motion-copy');
const progress = motion.querySelector('#motion-progress');
const play = motion.querySelector('#motion-play');
const scenes = [...motion.closest('.akaz-motion-layout').querySelectorAll('.akaz-motion-text li')].map(
  (slide) => slide.textContent.split(' · ')[1]
);
const sceneDuration = 6;
const duration = scenes.length * sceneDuration;
let elapsed = 0;
let startedAt = null;
let frame;
let scene = 0;

function render(now) {
  elapsed = Math.min(duration, (now - startedAt) / 1000);
  progress.value = elapsed;
  const nextScene = Math.min(scenes.length - 1, Math.floor(elapsed / sceneDuration));

  if (nextScene !== scene || copy.textContent !== scenes[nextScene]) {
    scene = nextScene;
    copy.textContent = scenes[scene];
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      copy.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }], 350);
    }
  }

  if (elapsed < duration) {
    frame = requestAnimationFrame(render);
  } else {
    startedAt = null;
    play.textContent = 'Rejouer l’animation';
  }
}

play.addEventListener('click', () => {
  if (startedAt !== null) {
    cancelAnimationFrame(frame);
    startedAt = null;
    play.textContent = 'Reprendre l’animation';
    return;
  }
  if (elapsed === duration) elapsed = 0;
  startedAt = performance.now() - elapsed * 1000;
  play.textContent = 'Mettre en pause';
  frame = requestAnimationFrame(render);
});

/* Les liens SVG fonctionnent également sans JavaScript. */
(() => {
  const viewer = document.querySelector('#viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const picture = viewer.querySelector('#viewer-image');
  const original = viewer.querySelector('#original');
  const close = viewer.querySelector('#close-viewer');
  let trigger;
  document.querySelectorAll('[data-zoom]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      picture.src = link.href;
      picture.alt = link.dataset.title;
      viewer.querySelector('#viewer-title').textContent = link.dataset.title;
      original.href = link.href;
      viewer.showModal();
      document.body.classList.add('modal-open');
      close.focus();
      viewer.querySelector('.viewer-scroll').scrollTo(0, 0);
    });
  });
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    trigger?.focus();
  });
})();

document.querySelectorAll('[data-featured-gallery]').forEach(gallery => {
  const slides = gallery.querySelector('.project-grid');
  const previous = gallery.querySelector('.featured-prev');
  const next = gallery.querySelector('.featured-next');
  const status = gallery.querySelector('.featured-status');

  function announceCurrentProject() {
    status.textContent = slides.children[2].querySelector('h3').textContent.trim();
  }

  previous.addEventListener('click', () => {
    slides.prepend(slides.lastElementChild);
    announceCurrentProject();
  });
  next.addEventListener('click', () => {
    slides.append(slides.firstElementChild);
    announceCurrentProject();
  });
  previous.hidden = false;
  next.hidden = false;
});

document.querySelectorAll('[data-scroll-carousel]').forEach(carousel => {
  const track = carousel.querySelector('.carousel-track');
  const controls = carousel.querySelector('.carousel-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const jumps = [...carousel.querySelectorAll('[data-carousel-jump]')].map(link => ({
    link,
    slide: document.getElementById(link.hash.slice(1))
  }));
  const behavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  const positionOf = slide => slide.offsetLeft - track.children[0].offsetLeft;

  function updateControls() {
    const maxScroll = track.scrollWidth - track.clientWidth;
    controls.hidden = maxScroll < 2;
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= maxScroll - 2;
    for (const {link, slide} of jumps) {
      if (Math.abs(track.scrollLeft - positionOf(slide)) < 2) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }

  function move(direction) {
    const step = positionOf(track.children[1]);
    track.scrollBy({left: direction * step, behavior: behavior()});
  }

  for (const {link, slide} of jumps) {
    link.addEventListener('click', event => {
      event.preventDefault();
      track.scrollTo({left: positionOf(slide), behavior: behavior()});
    });
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateControls, {passive: true});
  new ResizeObserver(updateControls).observe(track);
  updateControls();
});

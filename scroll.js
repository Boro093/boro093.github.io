// Native scrolling also supports touch, trackpads and keyboard navigation.
for (const track of document.querySelectorAll('.track')) {
  const controls = track.closest('section').querySelector('.controls');
  const [previous, next] = controls.querySelectorAll('button');
  function update() {
    const remaining = track.scrollWidth - track.clientWidth - track.scrollLeft;
    previous.disabled = track.scrollLeft < 2;
    next.disabled = remaining < 2;
    controls.hidden = track.scrollWidth <= track.clientWidth;
    controls.style.display = controls.hidden ? 'none' : '';
  }
  function move(direction) {
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    track.scrollBy({
      left: direction * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
}
// Temporarily disable navigation from project and experience cards.
document.querySelectorAll("a.card").forEach((card) => {
  card.removeAttribute("href");
  card.setAttribute("aria-disabled", "true");
});
// CHAYAI: scroll-linked motion belongs exclusively to the photographic hero.
const hero = document.querySelector('.photo-home .cinematic-hero');
const photo = hero?.querySelector('.cinematic-photo');
if (hero && photo) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 680px)');
  let frame = null;
  let previous = '';

  function render() {
    frame = null;
    if (reduced.matches) {
      photo.style.removeProperty('--parallax-y');
      photo.style.removeProperty('--parallax-scale');
      previous = '';
      return;
    }
    const bounds = hero.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -bounds.top / Math.min(bounds.height || 1, 650)));
    // Zoom always provides more edge coverage than the vertical displacement.
    const y = (progress * (compact.matches ? 4 : 6)).toFixed(3) + '%';
    const scale = (1 + progress * (compact.matches ? 0.12 : 0.18)).toFixed(5);
    const next = y + '|' + scale;
    if (next === previous) return;
    photo.style.setProperty('--parallax-y', y);
    photo.style.setProperty('--parallax-scale', scale);
    previous = next;
  }
  function schedule() {
    if (frame === null) frame = requestAnimationFrame(render);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  reduced.addEventListener('change', schedule);
  compact.addEventListener('change', schedule);
  render();
}

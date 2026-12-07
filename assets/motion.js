// Separate image frames preserve the existing photo dimensions and captions.
document.querySelectorAll('.vk-bond-photo img, .vk-team-photo, .vk-coach-photo img').forEach(img => {
  const frame = document.createElement('div');
  frame.className = 'vk-photo-frame';
  img.before(frame);
  frame.append(img);
  if (frame.parentElement.classList.contains('vk-bond-photo')) frame.style.height = '100%';
});

// Keep each mentor's existing crop and inline positioning intact.
document.querySelectorAll('img[src$="paulo-atualizado.jpeg"], img[src$="lori-atualizada.jpeg"], img[src$="joao-atualizado.jpeg"]').forEach(img => {
  img.parentElement.classList.add('vk-photo-frame');
});

const titles = document.querySelectorAll('section h2');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
    entry.target.style.setProperty('--vk-title-delay', `${80 + Math.min(index, 3) * 90}ms`);
    entry.target.classList.add('vk-in-view');
    observer.unobserve(entry.target);
  });
}, {threshold: 0.15}) : null;

titles.forEach(title => {
  const text = document.createElement('span');
  text.className = 'vk-title-text';
  text.append(...title.childNodes);
  title.append(text);
  title.classList.add('vk-motion-title');
  if (getComputedStyle(title).textAlign === 'center') title.classList.add('vk-motion-center');
  if (reduced.matches || !observer) title.classList.add('vk-in-view');
  else observer.observe(title);
});

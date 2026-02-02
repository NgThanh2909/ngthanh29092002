document.addEventListener('DOMContentLoaded', () => {
  const lantern = document.querySelector('.lantern');
  const images = lantern.querySelectorAll('img');

  images.forEach(img => {
    img.addEventListener('mouseenter', () => {
      lantern.style.animationPlayState = 'paused';
    });
    img.addEventListener('mouseleave', () => {
      lantern.style.animationPlayState = 'running';
    });
  });
});
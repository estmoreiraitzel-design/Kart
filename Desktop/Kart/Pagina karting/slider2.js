const track = document.querySelector('.slider-track2');
const slides = document.querySelectorAll('.slide2');
const nextBtn = document.querySelector('.next2');
const prevBtn = document.querySelector('.prev2');
const indicators = document.querySelectorAll('.indicator');

let index = 0;

function updateSlider() {
  track.style.transform = `translateX(-${index * 100}%)`;

  indicators.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

nextBtn.addEventListener('click', () => {
  index = (index + 1) % slides.length;
  updateSlider();
});

prevBtn.addEventListener('click', () => {
  index = (index - 1 + slides.length) % slides.length;
  updateSlider();
});

indicators.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    index = i;
    updateSlider();
  });
});

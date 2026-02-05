const track = document.querySelector('.testimonial-track');
const slides = Array.from(track.children);
const dotsContainer = document.getElementById('dots');

let currentIndex = 0;
let startX = 0;
let isDragging = false;
let autoSlide;

// Create dots dynamically
slides.forEach((_, index) => {
  const dot = document.createElement('span');
  dot.addEventListener('click', () => goToSlide(index));
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll('span');
dots[0].classList.add('active');

function goToSlide(index) {
  currentIndex = index;
  const offset = -index * 100;
  track.style.transition = 'transform 0.7s ease'; // smooth transition
  track.style.transform = `translateX(${offset}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  goToSlide(currentIndex);
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlide = setInterval(nextSlide, 4000);
}

function stopAutoSlide() {
  if (autoSlide) clearInterval(autoSlide);
}

// Touch events for mobile
track.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
  isDragging = true;
  stopAutoSlide();
});

track.addEventListener('touchmove', e => {
  if (!isDragging) return;
  const moveX = e.touches[0].clientX;
  const diff = startX - moveX;
  track.style.transition = 'none';
  track.style.transform = `translateX(calc(${-currentIndex * 100}% - ${diff / 3}px))`;
});

track.addEventListener('touchend', e => {
  isDragging = false;
  const endX = e.changedTouches[0].clientX;
  if (startX - endX > 50) nextSlide();
  else if (endX - startX > 50)
    goToSlide((currentIndex - 1 + slides.length) % slides.length);
  startAutoSlide();
});

// Pause on hover (desktop)
track.addEventListener('mouseenter', stopAutoSlide);
track.addEventListener('mouseleave', startAutoSlide);

startAutoSlide();

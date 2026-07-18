// PRELOADER
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  if (preloader) {
    preloader.style.transition = "opacity 0.8s ease";
    preloader.style.opacity = "0";

    setTimeout(() => {
      preloader.style.display = "none";
    }, 800);
  }
});

// FADE-IN ON SCROLL

const faders = document.querySelectorAll(".fade-in");

const appearOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

faders.forEach((fader) => {
  appearOnScroll.observe(fader);
});

let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
let startX = 0;
let endX = 0;

// Show a specific slide
function showSlide(n) {
  if (n >= slides.length) slideIndex = 0;
  if (n < 0) slideIndex = slides.length - 1;

  slides.forEach((slide) => (slide.style.display = "none"));

  if (slides.length > 0) {
    slides[slideIndex].style.display = "block";
  }
}

// Show first slide
if (slides.length > 0) {
  showSlide(slideIndex);
}

// Next/Prev button functionality
if (next) {
  next.addEventListener("click", () => {
    slideIndex++;
    showSlide(slideIndex);
  });
}

if (prev) {
  prev.addEventListener("click", () => {
    slideIndex--;
    showSlide(slideIndex);
  });
}

// Dots navigation
const dots = document.querySelectorAll(".dot");

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    slideIndex = parseInt(dot.getAttribute("data-slide"));
    showSlide(slideIndex);
  });
});

// Auto-play slideshow every 4 seconds
if (slides.length > 0) {
  setInterval(() => {
    slideIndex++;
    showSlide(slideIndex);
  }, 4000);
}

// Touch events for swipe
const container = document.querySelector(".slideshow-container");

if (container) {
  container.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  container.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;

    if (startX - endX > 50) {
      slideIndex++;
      showSlide(slideIndex);
    } else if (endX - startX > 50) {
      slideIndex--;
      showSlide(slideIndex);
    }
  });
}

// COUNTER ANIMATION
const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText.replace("+", "");

    const increment = target / 100;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target + "+";
    }
  };

  updateCount();
});

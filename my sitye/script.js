// انیمیشن تایپ برای pkfox
const typingEl = document.querySelector(".typing");
const words = ["pkfox", "Web Developer", "Freelancer", "Creative Mind"];
let i = 0;
let j = 0;
let isDeleting = false;
let speed = 100;

function type() {
  const currentWord = words[i];
  if (isDeleting) {
    typingEl.textContent = currentWord.substring(0, j--);
  } else {
    typingEl.textContent = currentWord.substring(0, j++);
  }

  if (!isDeleting && j === currentWord.length) {
    isDeleting = true;
    speed = 50;
    setTimeout(type, 800);
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
    speed = 100;
    setTimeout(type, 300);
  } else {
    setTimeout(type, speed);
  }
}
type();

// اسکرول انیمیشن
const faders = document.querySelectorAll(".fade-in");

function showOnScroll() {
  faders.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
window.addEventListener("load", showOnScroll);

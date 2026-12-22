

window.addEventListener("scroll", function() {
    const nav = document.querySelector(".navbar");

    if (window.scrollY > 20) {
        nav.classList.add("sticky");
    } else {
        nav.classList.remove("sticky");
    }
});


const text = document.querySelector(".typing");
const words = ["Web Developer", "Web Designer" , "Freelancer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    text.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    text.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }


  let typeSpeed = isDeleting ? 50 : 80;

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    typeSpeed = 1200;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typeSpeed = 300; 
  }

  setTimeout(type, typeSpeed);
}

document.addEventListener("DOMContentLoaded", type);

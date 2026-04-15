// Mobile Menu Toggle
function toggleMenu() {
  document.getElementById("menu").classList.toggle("show");
}

// Typing Animation
let text = ["Frontend Developer", "Web Designer", "JavaScript Learner"];
let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function type() {
  if (i < text.length) {
    if (!isDeleting && j <= text[i].length) {
      currentText = text[i].substring(0, j++);
    } else if (isDeleting && j >= 0) {
      currentText = text[i].substring(0, j--);
    }

    document.getElementById("typing").innerHTML = currentText;

    if (j == text[i].length) isDeleting = true;
    if (j == 0) {
      isDeleting = false;
      i++;
    }
  } else {
    i = 0;
  }

  setTimeout(type, 100);
}

type();
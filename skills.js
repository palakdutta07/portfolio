window.onload = function () {
  let bars = document.querySelectorAll(".progress-bar");
  bars.forEach(bar => {
    bar.style.width = bar.classList.contains("html") ? "90%" :
                      bar.classList.contains("css") ? "85%" :
                      "75%";
  });
};
const totalSlides = 15;
let current = 1;
const dotsContainer = document.getElementById("progressDots");
for (let i = 1; i <= totalSlides; i++) {
  const d = document.createElement("div");
  d.className = "dot" + (i === 1 ? " active" : "");
  d.onclick = () => goTo(i);
  dotsContainer.appendChild(d);
}
function goTo(n) {
  document.getElementById("slide-" + current).classList.remove("active");
  dotsContainer.children[current - 1].classList.remove("active");
  current = Math.max(1, Math.min(totalSlides, n));
  document.getElementById("slide-" + current).classList.add("active");
  dotsContainer.children[current - 1].classList.add("active");
  document.getElementById("counter").textContent =
    current + " / " + totalSlides;
}
function nextSlide() {
  goTo(current + 1);
}
function prevSlide() {
  goTo(current - 1);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowDown") nextSlide();
  if (e.key === "ArrowLeft" || e.key === "ArrowUp") prevSlide();
});

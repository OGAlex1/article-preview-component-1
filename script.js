const icon = document.querySelector(".bg-icon");
const popup = document.querySelector(".pop-up");
const triangle = document.querySelector(".triangle");

icon.addEventListener("mouseenter", () => {
  popup.classList.remove("sr-only");
  triangle.classList.remove("sr-only");
});

icon.addEventListener("mouseleave", () => {
  popup.classList.add("sr-only");
  triangle.classList.add("sr-only");
});

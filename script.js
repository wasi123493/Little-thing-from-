const openBtn = document.getElementById("openLetter");
const intro = document.getElementById("intro");
const letterPage = document.getElementById("letterPage");

openBtn.addEventListener("click", () => {
  intro.classList.add("fade-away");
  setTimeout(() => {
    intro.style.display = "none";
    letterPage.classList.add("show");
    letterPage.setAttribute("aria-hidden", "false");
    window.scrollTo({top: 0, behavior: "smooth"});
  }, 500);
});

const fadeStyle = document.createElement("style");
fadeStyle.textContent = `
.fade-away{animation:fadeAway .55s ease forwards}
@keyframes fadeAway{to{opacity:0;transform:scale(.985);filter:blur(3px)}}
`;
document.head.appendChild(fadeStyle);

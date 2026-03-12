// SIMPLE SCROLL REVEAL
window.addEventListener("scroll", () => {
const cards = document.querySelectorAll(".menu-card, .review");
cards.forEach(card => {
const rect = card.getBoundingClientRect();
if(rect.top < window.innerHeight - 50){
card.style.transform = "translateY(0) scale(1)";
card.style.opacity = "1";
card.style.transition = "0.6s";
} else{
card.style.transform = "translateY(20px) scale(0.95)";
card.style.opacity = "0.5";
}
});
});
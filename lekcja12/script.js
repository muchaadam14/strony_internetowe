"use strict"

const btn = document.getElementById("run-btn");
const container = document.getElementById("game-container");
const scoreDisplay = document.getElementById("score");
let clicks = 0;
let winAt = 3;

function moveButton() {
  // 1. Obliczamy maksymalny zakres ruchu (szerokość kontenera minus szerokość przycisku)
  const maxX = container.clientWidth - btn.offsetWidth;
  const maxY = container.clientHeight - btn.offsetHeight;

  // 2. Losujemy nowe współrzędne (Math.max zabezpiecza przed ujemnymi wartościami, gdyby przycisk był większy niż kontener)
  const randomX = Math.floor(Math.random() * Math.max(0, maxX));
  const randomY = Math.floor(Math.random() * Math.max(0, maxY));

  // 3. Ustawiamy nową pozycję przycisku
  btn.style.left = `${randomX}px`;
  btn.style.top = `${randomY}px`;
}

btn.addEventListener("mouseover", moveButton);

btn.addEventListener("click", function(){
    clicks = clicks + 1;
    scoreDisplay.textContent = "Kliknięcia: " + clicks;
    if (clicks >= winAt) {
        btn.removeEventListener("mouseover", moveButton)
        btn.textContent = "Brawo!";
    }
})
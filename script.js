const pages = document.querySelectorAll(".Page");
const menu = document.querySelector(".Menu");

let currentIndex = -1;
let totalAge = 0;
let answeredCards = Array(pages.length).fill(null);

function showPage(index) {
    menu.style.display = "none";
    pages.forEach(page => page.style.display = "none");

    if (index === -1) {
        menu.style.display = "flex";
    } else if (index >= 0 && index < pages.length) {
        pages[index].style.display = "flex";
        const yesBtn = pages[index].querySelector(".answerYes");
        const noBtn = pages[index].querySelector(".answerNo");

        // Reset botones
        yesBtn.disabled = false;
        noBtn.disabled = false;

        // Deshabilitar según respuesta previa
        if (answeredCards[index] === "yes") yesBtn.disabled = true;
        if (answeredCards[index] === "no") noBtn.disabled = true;

        // Asignar eventos dinámicos
        yesBtn.onclick = () => answerYes(index);
        noBtn.onclick = () => answerNo(index);
    }

    currentIndex = index;
}

function startApp() {
    totalAge = 0;
    answeredCards = Array(pages.length).fill(null);
    showPage(0);
}

function getCardValue(index) {
    const page = pages[index];
    const h2 = page.querySelector(".cartas h2");
    const text = h2.textContent;
    // Tomar primer número válido
    const numbers = text.match(/\d+/g); 
    return numbers ? parseInt(numbers[0], 10) : 0;
}

function recalcTotalAge() {
    totalAge = 0;
    answeredCards.forEach((ans, i) => {
        if (ans === "yes") totalAge += getCardValue(i);
    });
}

function answerYes(index) {
    answeredCards[index] = "yes";
    recalcTotalAge();
    showPage(index); // refresca botones
}

function answerNo(index) {
    answeredCards[index] = "no";
    recalcTotalAge();
    showPage(index); // refresca botones
}

function next() {
    if (currentIndex < pages.length - 1) showPage(currentIndex + 1);
    else showResult();
}

function back() {
    if (currentIndex > 0) showPage(currentIndex - 1);
    else showPage(-1);
}

function showResult() {
    alert("Tu edad es: " + totalAge + " 🎉");
    showPage(-1);
}

window.addEventListener("DOMContentLoaded", () => {
    showPage(-1);
});
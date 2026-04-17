const animals = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊"];
let cards = [...animals, ...animals]; // duplicamos
cards.sort(() => 0.5 - Math.random()); // mezclar

const board = document.getElementById("game-board");

let firstCard = null;
let secondCard = null;
let lockBoard = false;

// Crear tablero
cards.forEach((animal) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.animal = animal;
    card.textContent = "";
    card.addEventListener("click", flipCard);

    board.appendChild(card);
});

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add("flipped");
    this.textContent = this.dataset.animal;

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    checkMatch();
}

function checkMatch() {
    if (firstCard.dataset.animal === secondCard.dataset.animal) {
        resetBoard();
    } else {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            firstCard.textContent = "";
            secondCard.textContent = "";
            resetBoard();
        }, 1000);
    }
}

function resetBoard() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}
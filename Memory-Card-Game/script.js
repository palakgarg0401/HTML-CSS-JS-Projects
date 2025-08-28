const icons = [
    "🐱","🐶","🦊","🐼","🐸","🐵","🦄","🐙"
];

let cards = [...icons, ...icons];
let firstCard, secondCard;
let lockBoard = false;
let moves = 0;
let matches = 0;
let time = 0;
let timerInterval;

const movesCounter = document.getElementById("moves");
const timeCounter = document.getElementById("time");
const gameContainer = document.getElementById("game");

function createBoard() {
    cards.forEach(icon => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <div class = "card-inner">
                <div class = "front"></div>
                <div class = "back">${icon}</div>
            </div>
        `;
        gameContainer.appendChild(card);
    })
}

createBoard();
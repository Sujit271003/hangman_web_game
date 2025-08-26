const startButton = document.getElementById("start-button");
const startContainer = document.getElementById("start-container");
const gameContainer = document.getElementById("game-container");
const wordElement = document.getElementById("word");
const wrongLettersElement = document.getElementById("wrong-letters");
const playAgainButton = document.getElementById("play-button");
const popup = document.getElementById("popup-container");
const finalMessage = document.getElementById("final-message");
const figureParts = document.querySelectorAll(".figure-part");
const keyboard = document.getElementById("keyboard");
const hintElement = document.getElementById("hint");

const words = [
  { word: "javascript", hint: "Programming language for the web" },
  { word: "hangman", hint: "The name of this game" },
  { word: "developer", hint: "A person who writes code" },
  { word: "algorithm", hint: "A step-by-step problem-solving process" },
  { word: "variable", hint: "A container for storing data in programming" }
];

let selectedWordObj;
let selectedWord;
let correctLetters = [];
let wrongLetters = [];

// Display word
function displayWord() {
  wordElement.innerHTML = selectedWord
    .split("")
    .map(letter =>
      correctLetters.includes(letter) ? letter : "_"
    )
    .join(" ");

  const innerWord = wordElement.innerText.replace(/\s/g, "");

  if (innerWord === selectedWord) {
    finalMessage.innerText = "🎉 Congratulations! You won!";
    popup.style.display = "flex";
  }
}

// Update wrong letters
function updateWrongLetters() {
  wrongLettersElement.innerHTML = `
    ${wrongLetters.length > 0 ? "<p>Wrong:</p>" : ""}
    ${wrongLetters.join(", ")}
  `;

  figureParts.forEach((part, index) => {
    const errors = wrongLetters.length;
    if (index < errors) {
      part.style.display = "block";
    } else {
      part.style.display = "none";
    }
  });

  if (wrongLetters.length === figureParts.length) {
    finalMessage.innerText = "😞 You lost! The word was: " + selectedWord;
    popup.style.display = "flex";
  }
}

// Handle guess
function handleGuess(letter, buttonEl) {
  if (selectedWord.includes(letter)) {
    if (!correctLetters.includes(letter)) {
      correctLetters.push(letter);
      displayWord();
    }
  } else {
    if (!wrongLetters.includes(letter)) {
      wrongLetters.push(letter);
      updateWrongLetters();
    }
  }
  if (buttonEl) buttonEl.classList.add("disabled");
}

// Generate on-screen keyboard
function generateKeyboard() {
  keyboard.innerHTML = "";
  const letters = "abcdefghijklmnopqrstuvwxyz".split("");
  letters.forEach(letter => {
    const button = document.createElement("div");
    button.classList.add("key");
    button.innerText = letter;
    button.addEventListener("click", () => handleGuess(letter, button));
    keyboard.appendChild(button);
  });
}

// Physical keyboard support
window.addEventListener("keydown", e => {
  if (e.key >= "a" && e.key <= "z") {
    const button = [...document.querySelectorAll(".key")]
      .find(b => b.innerText === e.key);
    handleGuess(e.key, button);
  }
});

// Start Game button
startButton.addEventListener("click", () => {
  startContainer.style.display = "none";
  gameContainer.style.display = "block";
  keyboard.style.display = "grid";
  hintElement.style.display = "block";

  initGame();
});

// Restart game
playAgainButton.addEventListener("click", () => {
  initGame();
  popup.style.display = "none";
  document.querySelectorAll(".key").forEach(k => k.classList.remove("disabled"));
});

// Initialize game
function initGame() {
  correctLetters = [];
  wrongLetters = [];

  selectedWordObj = words[Math.floor(Math.random() * words.length)];
  selectedWord = selectedWordObj.word;

  hintElement.innerText = `Hint: ${selectedWordObj.hint}`;

  displayWord();
  updateWrongLetters();
  generateKeyboard();
}

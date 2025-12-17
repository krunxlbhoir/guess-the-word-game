const words = ["javascript", "coding", "challenge", "frontend", "developer", "browser", "react", "dynamic"];

let currentWord = "";
let tries = 0;
let mistakes = [];

const scrambledEl = document.getElementById("scrambledWord");
const inputsEl = document.getElementById("inputs");
const triesEl = document.getElementById("tries");
const mistakesEl = document.getElementById("mistakes");
const messageEl = document.getElementById("message");

function initGame() {
    currentWord = words[Math.floor(Math.random() * words.length)];
    const scrambled = currentWord.split('').sort(() => Math.random() - 0.5).join('');
    
    scrambledEl.textContent = scrambled;
    tries = 0;
    mistakes = [];
    messageEl.textContent = "";
    updateStats();
    createInputs();
}

function createInputs() {
    inputsEl.innerHTML = "";
    for (let i = 0; i < currentWord.length; i++) {
        const input = document.createElement("input");
        input.type = "text";
        input.maxLength = 1;
        input.dataset.index = i;
        
        // Handle character typing
        input.addEventListener("input", (e) => handleInput(e, i));
        // Handle Backspace & Navigation
        input.addEventListener("keydown", (e) => handleKeyDown(e, i));
        
        inputsEl.appendChild(input);
    }
    inputsEl.firstChild.focus();
}

function handleInput(e, index) {
    const val = e.target.value.toLowerCase();
    e.target.value = val;

    if (val) {
        if (val === currentWord[index]) {
            const next = inputsEl.children[index + 1];
            if (next) next.focus();
            checkWin();
        } else {
            triggerError(e.target);
        }
    }
}

function handleKeyDown(e, index) {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
        inputsEl.children[index - 1].focus();
    }
}

function triggerError(inputEl) {
    inputEl.value = "";
    tries++;
    const char = "❌"; // Or log the wrong letter
    
    inputsEl.classList.add("shake");
    setTimeout(() => inputsEl.classList.remove("shake"), 400);

    updateStats();
    if (tries >= 6) {
        messageEl.style.color = "var(--error)";
        messageEl.textContent = `Game Over! Word was: ${currentWord.toUpperCase()}`;
        setTimeout(initGame, 2000);
    }
}

function updateStats() {
    triesEl.textContent = tries;
    mistakesEl.textContent = mistakes.join(", ");
}

function checkWin() {
    const guess = Array.from(inputsEl.querySelectorAll("input"))
        .map(i => i.value)
        .join("");
        
    if (guess === currentWord) {
        messageEl.style.color = "var(--success)";
        messageEl.textContent = "🎉 Amazing! You got it!";
        Array.from(inputsEl.querySelectorAll("input")).forEach(i => i.disabled = true);
        setTimeout(initGame, 2000);
    }
}

document.getElementById("randomBtn").addEventListener("click", initGame);
document.getElementById("resetBtn").addEventListener("click", () => {
    Array.from(inputsEl.querySelectorAll("input")).forEach(i => i.value = "");
    inputsEl.firstChild.focus();
});

initGame();
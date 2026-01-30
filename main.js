const textToType = document.getElementById('text-to-type');
const userInput = document.getElementById('user-input');
const startBtn = document.getElementById('start-btn');
const timeDisplay = document.getElementById('time');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');

const sampleTexts = [
    "The quick brown fox jumps over the lazy dog.",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Programming is the art of telling a computer what to do.",
    "The sun always shines brightest after the rain.",
];

let timer;
let time = 0;
let currentText = "";

function startGame() {
    currentText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    textToType.textContent = currentText;
    userInput.value = "";
    userInput.focus();
    time = 0;
    timeDisplay.textContent = time;
    wpmDisplay.textContent = 0;
    accuracyDisplay.textContent = 0;

    clearInterval(timer);
    timer = setInterval(() => {
        time++;
        timeDisplay.textContent = time;
        updateStats();
    }, 1000);
}

function updateStats() {
    const typedText = userInput.value;
    const typedWords = typedText.split(/\s+/).filter(word => word !== "").length;
    const wpm = Math.round((typedWords / time) * 60) || 0;
    wpmDisplay.textContent = wpm;

    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === currentText[i]) {
            correctChars++;
        }
    }
    const accuracy = Math.round((correctChars / typedText.length) * 100) || 0;
    accuracyDisplay.textContent = accuracy;
}

startBtn.addEventListener('click', startGame);
userInput.addEventListener('input', updateStats);

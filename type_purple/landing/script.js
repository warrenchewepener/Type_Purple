// Sentences
const sentences = [
  "“It does not matter how slowly you go as long as you do not stop.”",
  "“He who controls others may be powerful,but he who has mastered himself is mightier still.”",
  "“Appear weak when you are strong,and strong when you are weak.”",
  "“I think,therefore I am.”",
  "“Imagination is more important than knowledge.”"
];

// Background images — put your images in 'images/' folder
const images = [
  "images/jungle.jpg",
  "images/purple_sea.png",
  "images/city.jpg",
  "images/purple_grass.png"
];

let bgIndex = 0;
let currentSentence = sentences[Math.floor(Math.random() * sentences.length)];
let startTime = null;

// DOM elements
const sentenceEl = document.getElementById("sentence");
const inputEl = document.getElementById("typingInput");
const resultEl = document.getElementById("result");
const backgroundEl = document.getElementById("background");

// Initialize first sentence and background
sentenceEl.innerText = currentSentence;
backgroundEl.style.backgroundImage = `url('${images[bgIndex]}')`;

// Cycle background images every 5 seconds
setInterval(() => {
  bgIndex = (bgIndex + 1) % images.length;
  backgroundEl.style.backgroundImage = `url('${images[bgIndex]}')`;
}, 5000);

// Start test
document.getElementById("startBtn").addEventListener("click", () => {
  startTime = new Date().getTime();
  inputEl.value = "";
  inputEl.focus();
  resultEl.innerText = "Press Enter once you're done";
});

// Calculate results
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && startTime) {
    const typed = inputEl.value;
    const endTime = new Date().getTime();
    const timeTaken = (endTime - startTime) / 1000;

    // Accuracy calculation
    let correctChars = 0;
    for (let i = 0; i < Math.min(typed.length, currentSentence.length); i++) {
      if (typed[i] === currentSentence[i]) correctChars++;
    }
    const accuracy = (correctChars / currentSentence.length) * 100;

    // Words per minute
    const wpm = typed.split(" ").length / timeTaken * 60;

    resultEl.innerText = `Time Taken: ${timeTaken.toFixed(2)} sec\nAccuracy: ${accuracy.toFixed(2)}%\nSpeed: ${wpm.toFixed(2)} WPM`;
    startTime = null;
  }
});

// Replay test
document.getElementById("replayBtn").addEventListener("click", () => {
  currentSentence = sentences[Math.floor(Math.random() * sentences.length)];
  sentenceEl.innerText = currentSentence;
  inputEl.value = "";
  resultEl.innerText = "";
  startTime = null;
  inputEl.focus();
});

// Quit test
document.getElementById("quitBtn").addEventListener("click", () => {
  alert("Thanks for playing!");
  window.close(); // Works only in some browser contexts
});

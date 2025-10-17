const quizData = [
{
question: "What does 'let' declare in JavaScript?",
options: ["A constant value", "A changeable variable", "A function", "An array"],
correct: 1
},
{
question: "Which is the strict equality operator?",
options: ["==", "=", "===", "!="],
correct: 2
},
// {
// question: "What is the purpose of a for loop?",
// options: ["To declare variables", "To repeat code a set number of times", "To handle events", "To style elements"],
// correct: 1
// },
// {
// question: "How do you select an element by ID in the DOM?",
// options: ["querySelector", "getElementById", "createElement", "appendChild"],
// correct: 1
// },
// {
// question: "What is the difference between 'null' and 'undefined'?",
// options: ["They are exactly the same", "Null is assigned, undefined is not assigned", "Undefined is a type, null is not", "Null is a number, undefined is a string"],
// correct: 1
// },
// {
// question: "Which method adds an element at the end of an array?",
// options: ["unshift()", "push()", "pop()", "shift()"],
// correct: 1
// },
// {
// question: "What does JSON stand for?",
// options: ["JavaScript Object Notation", "JavaScript Online Navigation", "Java Standard Object Network", "JavaScript Oriented Notation"],
// correct: 0
// },
// {
// question: "What is the purpose of 'use strict'?",
// options: ["To make code run faster", "To enforce stricter parsing and error handling", "To include external libraries", "To make variables global"],
// correct: 1
// },
// {
// question: "Which operator is used for exponentiation?",
// options: ["^", "**", "^^", "##"],
// correct: 1
// },
// {
// question: "What is the correct way to check if a variable is an array?",
// options: ["typeof arr", "arr.isArray()", "Array.isArray(arr)", "arr instanceof Array"],
// correct: 2
// },
// {
// question: "How do you declare an arrow function?",
// options: ["function => {}", "=> function {}", "() => {}", "function() =>"],
// correct: 2
// },
// {
// question: "What does the 'this' keyword refer to in an arrow function?",
// options: ["Global object", "Parent function's context", "Window object", "The function itself"],
// correct: 1
// },
// {
// question: "Which method is used to remove the last element from an array?",
// options: ["pop()", "shift()", "splice()", "slice()"],
// correct: 0
// },
// {
// question: "What is event bubbling?",
// options: ["Creating multiple events", "Event propagation from child to parent", "Creating event listeners", "Removing event listeners"],
// correct: 1
// },
// {
// question: "How do you convert a string to a number in JavaScript?",
// options: ["toString()", "parseInt()", "String()", "Number()"],
// correct: 3
// },
// {
// question: "What is the purpose of setTimeout()?",
// options: ["Stop code execution", "Execute code after a delay", "Execute code immediately", "Clear all timers"],
// correct: 1
// },
// {
// question: "Which method is used to join array elements into a string?",
// options: ["concat()", "join()", "split()", "slice()"],
// correct: 1
// },
// {
// question: "What is the result of 3 + '3' in JavaScript?",
// options: ["6", "33", "Error", "undefined"],
// correct: 1
// },
// {
// question: "How do you check if a property exists in an object?",
// options: ["hasOwnProperty()", "exists()", "includes()", "contains()"],
// correct: 0
// },
// {
// question: "What is the purpose of the async/await keywords?",
// options: ["To create loops", "To handle promises more elegantly", "To declare variables", "To create objects"],
// correct: 1
// }
];
let currentQuestion = 0;
let score = 0;
let totalQuestions = quizData.length;
let selectedAnswer = -1;
let timerInterval; // For per-question timer
let timeLeft = 30; // 30 seconds per question
let highScores = [];

// Utility: Update progress bar
function updateProgress() {
const progress = ((currentQuestion + 1) / totalQuestions) * 100;
document.getElementById('progress-fill').style.width = progress + '%';
document.getElementById('current-q').textContent = currentQuestion + 1;
document.getElementById('total-q').textContent = totalQuestions;
}
// Extension: Start timer for each question
function startTimer() {
timeLeft = 30;
document.getElementById('timer-container').style.display = 'block';
document.getElementById('timer-text').textContent = timeLeft;
document.getElementById('timer-fill').style.width = '100%';
timerInterval = setInterval(() => {
timeLeft--;
document.getElementById('timer-text').textContent = timeLeft;
document.getElementById('timer-fill').style.width = (timeLeft / 30 * 100) + '%';
if (timeLeft <= 0) {
clearInterval(timerInterval);
nextQuestion(); // Auto-advance on timeout
}
}, 1000);
}
// Extension: Clear timer
function clearTimer() {
if (timerInterval) {
clearInterval(timerInterval);
document.getElementById('timer-container').style.display = 'none';
}
}
function loadQuestion() {
try {
const q = quizData[currentQuestion];
if (!q) throw new Error('No question data');
document.getElementById('question').textContent = q.question;
const optionsDiv = document.getElementById('options');
optionsDiv.innerHTML = '';
q.options.forEach((option, index) => {
const btn = document.createElement('button');
btn.textContent = option;
btn.classList.add('option');
btn.setAttribute('aria-label', `Option: ${option}`);
btn.onclick = () => selectOption(index);
optionsDiv.appendChild(btn);
});
document.getElementById('next-btn').style.display = 'none';
updateProgress();
startTimer(); // Extension: Timer starts
} catch (error) {
console.error('Error loading question:', error);
document.getElementById('question').innerHTML = '<p style="color: red;">Error loading question. Check console.</p>';
}

}
function selectOption(index) {
if (selectedAnswer !== -1) return; // Prevent multiple selections
selectedAnswer = index;
clearTimer(); // Stop timer on answer
const options = document.querySelectorAll('.option');
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');

options.forEach((opt, i) => {
opt.disabled = true; // Disable after selection
opt.classList.remove('correct', 'incorrect');
if (i === quizData[currentQuestion].correct) {
opt.classList.add('correct');
if (index === quizData[currentQuestion].correct) {
correctSound.currentTime = 0;
correctSound.play();
}
} else if (i === index && index !== quizData[currentQuestion].correct) {
opt.classList.add('incorrect');
wrongSound.currentTime = 0;
wrongSound.play();
}
});
document.getElementById('next-btn').style.display = 'block';
}
function nextQuestion() {
if (selectedAnswer === quizData[currentQuestion].correct) {
score++;
}
currentQuestion++;
selectedAnswer = -1;
if (currentQuestion < totalQuestions) {
loadQuestion();
} else {
showScore();
}
}
function showScore() {
    clearTimer();
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('score-container').style.display = 'block';
    const percentage = Math.round((score / totalQuestions) * 100);
    document.getElementById('score-circle-text').textContent = score;
    document.getElementById('total-score').textContent = totalQuestions;
    let feedback = '';
    if (percentage >= 80) feedback = "Outstanding! You're a JavaScript wizard. 🌟";
    else if (percentage >= 60) feedback = "Well done! Keep practicing those concepts. 👍";
    else feedback = "Good start—dive back into the lecture notes for a refresh. 📚";
    document.getElementById('feedback').textContent = feedback;
    displayHighScores();
    document.getElementById('high-score').style.display = 'block';
}

function restartQuiz() {
    const playerName = prompt("Enter your name for the high score list:");
    highScores.push({
        score,
        playerName: playerName,
    });
    highScores.sort((a, b) => b.score - a.score);
    highScores.splice(5);
    displayHighScores();
    currentQuestion = 0;
    score = 0;
    selectedAnswer = -1;
    document.getElementById('question-container').style.display = 'block';
    document.getElementById('score-container').style.display = 'none';
    document.getElementById('high-score').style.display = 'none';
    loadQuestion();
}

function displayHighScores() {
    const highScoreElement = document.getElementById('high-score');
    if (highScores.length > 0) {
        let highScoreHTML = `
            <h3 style="color: #4a5568; margin-bottom: 15px;">🏆 Top 5 High Scores (Session)</h3>
            <div class="high-score-list" style="max-width: 400px; margin: 0 auto;">
        `;
        highScores.forEach((score, index) => {
            const medalEmoji = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🎯';
            highScoreHTML += `
                <div class="score-entry" style="
                    margin: 10px 0;
                    padding: 15px;
                    background: ${index === 0 ? 'linear-gradient(135deg, #ffd700, #ffc800)' : '#f7fafc'};
                    border-radius: 10px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                    animation: fadeIn 0.5s ease-out ${index * 0.1}s;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                ">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="font-size: 1.2em;">${medalEmoji}</span>
                        <div>
                            <div style="font-weight: 600;">${score.playerName}</div>
                        </div>
                    </div>
                    <div style="font-weight: bold; color: #4a5568;">
                        ${score.score} points
                    </div>
                </div>
            `;
        });
        highScoreHTML += '</div>';
        highScoreElement.innerHTML = highScoreHTML;
        highScoreElement.style.display = 'block';
    }
}
const el = document.getElementById('high-score');
console.log(el);
// Initialize on page load
el.style.display = 'block';
document.addEventListener('DOMContentLoaded', loadQuestion);
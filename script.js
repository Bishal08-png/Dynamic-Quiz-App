const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Preprocessor",
            "Hyper Text Markup Language",
            "Hyper Text Multiple Language",
            "Hyper Tool Multi Language"
        ],
        correct: 1
    },
    {
        question: "Which of the following is correct about CSS?",
        options: [
            "CSS is used to structure a web page.",
            "CSS is used to style a web page.",
            "CSS is a database.",
            "CSS stands for Creative Style Sheets."
        ],
        correct: 1
    },
    {
        question: "Inside which HTML element do we put the JavaScript?",
        options: [
            "&lt;scripting&gt;",
            "&lt;js&gt;",
            "&lt;script&gt;",
            "&lt;javascript&gt;"
        ],
        correct: 2
    },
    {
        question: "What is the result of '2' + 2 in JavaScript?",
        options: [
            "4",
            "'22'",
            "undefined",
            "NaN"
        ],
        correct: 1
    },
    {
        question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
        options: [
            "&lt;script href='xxx.js'&gt;",
            "&lt;script name='xxx.js'&gt;",
            "&lt;script src='xxx.js'&gt;",
            "&lt;script file='xxx.js'&gt;"
        ],
        correct: 2
    }
];

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCount = document.getElementById('question-count');
const scoreDisplay = document.getElementById('score-display');
const progressBar = document.getElementById('progress-bar');
const finalScore = document.getElementById('final-score');
const scoreMessage = document.getElementById('score-message');

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false;

// Initialize
function init() {
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
}

function startQuiz() {
    switchScreen(startScreen, quizScreen);
    loadQuestion();
}

function loadQuestion() {
    isAnswered = false;
    const currentQuestion = questions[currentQuestionIndex];
    
    // Update headers
    questionCount.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    scoreDisplay.textContent = `Score: ${score}`;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    // Load text
    questionText.textContent = currentQuestion.question;
    
    // Clear old options
    optionsContainer.innerHTML = '';
    
    // Create new options
    currentQuestion.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option fade-in';
        optionEl.innerHTML = `<span>${option}</span>`;
        
        // Add minimal animation delay for better UX cascading-in
        optionEl.style.animationDelay = `${index * 0.1}s`;
        
        optionEl.addEventListener('click', () => selectOption(index, optionEl));
        optionsContainer.appendChild(optionEl);
    });
    
    nextBtn.classList.add('hidden');
}

function selectOption(selectedIndex, optionEl) {
    if (isAnswered) return;
    isAnswered = true;
    
    const correctIndex = questions[currentQuestionIndex].correct;
    const allOptions = optionsContainer.children;
    
    // Disable all options
    Array.from(allOptions).forEach(opt => opt.classList.add('disabled'));
    
    // Check answer
    if (selectedIndex === correctIndex) {
        optionEl.classList.add('correct');
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
    } else {
        optionEl.classList.add('wrong');
        // Highlight correct option too
        allOptions[correctIndex].classList.add('correct');
    }
    
    nextBtn.classList.remove('hidden');
    
    // Change next button to Finish on last question
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerHTML = 'Finish Quiz <span class="arrow">→</span>';
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    // Complete progress bar
    progressBar.style.width = '100%';
    
    setTimeout(() => {
        switchScreen(quizScreen, endScreen);
        finalScore.textContent = score;
        
        // Set message based on score
        const percentage = (score / questions.length) * 100;
        if (percentage === 100) {
            scoreMessage.textContent = "Perfect! You're a genius 🏆";
        } else if (percentage >= 70) {
            scoreMessage.textContent = "Great job! Keep it up 👍";
        } else if (percentage >= 40) {
            scoreMessage.textContent = "Good try, but you can do better! 🙂";
        } else {
            scoreMessage.textContent = "You need to study more! 📖";
        }
    }, 500); // Slight delay for the progress bar to finish filling
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextBtn.innerHTML = 'Next Question <span class="arrow">→</span>';
    
    switchScreen(endScreen, startScreen);
    setTimeout(() => {
        progressBar.style.width = '0%';
    }, 400); // reset progress bar invisibly
}

// Helper to switch screens
function switchScreen(hideScreen, showScreen) {
    hideScreen.classList.remove('active');
    setTimeout(() => {
        showScreen.classList.add('active');
    }, 400); // Wait for fade out animation
}

// Add simple CSS animation class dynamically
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        animation: fadeInRight 0.5s ease forwards;
        opacity: 0;
        transform: translateX(20px);
    }
    @keyframes fadeInRight {
        to { opacity: 1; transform: translateX(0); }
    }
`;
document.head.appendChild(style);

// Run init when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

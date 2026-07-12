// 1. DATA: Quiz Questions (Updated with General Knowledge)
const quizData = [
    {
        question: "Who is the Prime Minister of India?",
        options: ["Narendra Modi", "Rahul Gandhi", "Droupadi Murmu", "Amit Shah"],
        correct: 0
    },
    {
        question: "Where is the capital of India?",
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        correct: 1
    },
    {
        question: "Which is the national animal of India?",
        options: ["Lion", "Elephant", "Royal Bengal Tiger", "Leopard"],
        correct: 2
    },
    {
        question: "Which river is known as the holy river of India?",
        options: ["Yamuna", "Ganga", "Godavari", "Narmada"],
        correct: 1
    }
];

// 2. STATE Variables
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

// 3. DOM Elements
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");
const progressText = document.getElementById("progress-text");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-btn");
const finalScore = document.getElementById("final-score");
const feedbackMessage = document.getElementById("feedback-message");
const restartButton = document.getElementById("restart-btn");

// 4. FUNCTIONS
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultsScreen.style.display = "none";
    quizScreen.style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    hasAnswered = false;
    nextButton.style.display = "none";
    optionsContainer.innerHTML = "";

    const currentQuiz = quizData[currentQuestionIndex];
    
    // Render text
    progressText.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    questionText.innerText = currentQuiz.question;

    // Render options dynamically
    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => handleOptionClick(button, index));
        optionsContainer.appendChild(button);
    });
}

function handleOptionClick(selectedButton, selectedIndex) {
    if (hasAnswered) return; // Prevent clicking multiple options
    hasAnswered = true;

    const currentQuiz = quizData[currentQuestionIndex];
    const allButtons = optionsContainer.querySelectorAll(".option-btn");

    // Disable all options immediately
    allButtons.forEach(btn => btn.disabled = true);

    // Correct answer validation
    if (selectedIndex === currentQuiz.correct) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("wrong");
        // Reveal the correct answer visually
        allButtons[currentQuiz.correct].classList.add("correct");
    }

    // Show the next step button
    nextButton.style.display = "block";
    if (currentQuestionIndex === quizData.length - 1) {
        nextButton.innerText = "Finish Quiz";
    } else {
        nextButton.innerText = "Next Question";
    }
}

function handleNextButton() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.style.display = "none";
    resultsScreen.style.display = "block";
    finalScore.innerText = `${score} / ${quizData.length}`;

    // Conditional End-Game Logic
    const percentage = (score / quizData.length) * 100;
    if (percentage === 100) {
        feedbackMessage.innerText = "Perfect score! Outstanding General Knowledge! 🏆";
        feedbackMessage.style.color = "var(--success-color)";
    } else if (percentage >= 50) {
        feedbackMessage.innerText = "Good job! You passed the quiz. 👍";
        feedbackMessage.style.color = "var(--primary-color)";
    } else {
        feedbackMessage.innerText = "Keep learning and try again! 📚";
        feedbackMessage.style.color = "var(--error-color)";
    }
}

// 5. EVENT LISTENERS
nextButton.addEventListener("click", handleNextButton);
restartButton.addEventListener("click", startQuiz);

// Initialize the app on page load
startQuiz();

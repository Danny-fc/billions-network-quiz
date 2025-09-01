// Quiz data
const quizData = [
    {
        question: "What is the main slogan of Billions Network?",
        options: ["Connecting the Future", "The Human & AI Network", "Trust in Digital ID", "Blockchain for All"],
        answer: "The Human & AI Network"
    },
    {
        question: "Billions Network was previously known as what?",
        options: ["Polygon Identity", "Ethereum ID", "Digital Trust Labs", "zkPassport"],
        answer: "Polygon Identity"
    },
    {
        question: "In what year did Billions Network spin off from Polygon Labs?",
        options: ["2022", "2023", "2024", "2025"],
        answer: "2024"
    },
    {
        question: "What is the core goal of Billions Network?",
        options: ["To build the biggest crypto exchange", "To build trust between humans and AI", "To replace government IDs", "To create NFT marketplaces"],
        answer: "To build trust between humans and AI"
    },
    {
        question: "Which technology enables Billions' privacy-preserving verification?",
        options: ["Artificial Intelligence", "Zero-Knowledge Proofs (ZKPs)", "Smart Contracts only", "Cloud Encryption"],
        answer: "Zero-Knowledge Proofs (ZKPs)"
    },
    {
        question: "What kind of verification can Billions enable with just a phone and ID?",
        options: ["Social media login", "Anonymous human verification", "Crypto wallet recovery", "KYC for banks"],
        answer: "Anonymous human verification"
    },
    {
        question: "Billions Network ensures fairness in rewards through what mechanism?",
        options: ["Gasless transactions", "Proof of Work", "Sybil-resistant reward systems", "Mining pools"],
        answer: "Sybil-resistant reward systems"
    },
    {
        question: "What type of documents can be scanned for verification in the Billions app?",
        options: ["Driver's license only", "Bank statements", "Biometric passports & national ID cards", "Utility bills"],
        answer: "Biometric passports & national ID cards"
    },
    {
        question: "What additional step ensures the user is real during verification?",
        options: ["Selfie only", "Biometric liveness checks", "Email confirmation", "Fingerprint only"],
        answer: "Biometric liveness checks"
    },
    {
        question: "Billions Network tokenomics are designed to balance which two groups?",
        options: ["Governments and businesses", "Miners and traders", "Humans and AI agents", "Developers and investors"],
        answer: "Humans and AI agents"
    },
    {
        question: "Which is a major use case of Billions Network's identity solution?",
        options: ["Crypto trading bots", "Preventing bots and fake accounts", "Advertising analytics", "Cloud storage"],
        answer: "Preventing bots and fake accounts"
    },
    {
        question: "Which cryptographic method powers Billions' identity proofs?",
        options: ["Hashing", "Zero-Knowledge cryptographic proofs", "RSA keys", "Multi-signature wallets"],
        answer: "Zero-Knowledge cryptographic proofs"
    },
    {
        question: "What kind of rewards can verified humans earn?",
        options: ["NFTs", "Participation and engagement incentives", "Mining rewards", "Lottery entries"],
        answer: "Participation and engagement incentives"
    },
    {
        question: "Which blockchain ecosystem did Billions originally emerge from?",
        options: ["Solana", "Polygon Labs", "Ethereum Classic", "Avalanche"],
        answer: "Polygon Labs"
    },
    {
        question: "What type of AI does Billions aim to collaborate with?",
        options: ["Self-learning AI without rules", "Trustworthy, human-aligned AI", "Military AI", "Advertising AI"],
        answer: "Trustworthy, human-aligned AI"
    },
    {
        question: "What makes Billions' verification privacy-first?",
        options: ["It deletes accounts after login", "It hides wallet balances", "Users prove identity without exposing personal data", "It uses anonymous emails"],
        answer: "Users prove identity without exposing personal data"
    },
    {
        question: "What problem does Billions fight against in online communities?",
        options: ["Phishing", "Sybil attacks (fake/multiple accounts)", "Internet spam", "Server downtime"],
        answer: "Sybil attacks (fake/multiple accounts)"
    },
    {
        question: "What's the role of humans in the Billions ecosystem?",
        options: ["To replace AI", "To act as trusted verifiers and participants", "To mine tokens", "To trade NFTs"],
        answer: "To act as trusted verifiers and participants"
    },
    {
        question: "Billions Network builds a bridge of trust between which two groups?",
        options: ["Users and governments", "Banks and crypto firms", "Humans and AI systems", "Developers and exchanges"],
        answer: "Humans and AI systems"
    },
    {
        question: "What is the biggest advantage of Billions' decentralized identity system?",
        options: ["Faster internet", "Users own and control their digital identities", "Free government IDs", "Unlimited airdrops"],
        answer: "Users own and control their digital identities"
    }
];

// Quiz state
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let quizCompleted = false;

// DOM elements
const questionSection = document.getElementById('questionSection');
const feedbackSection = document.getElementById('feedbackSection');
const resultsSection = document.getElementById('resultsSection');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const feedbackIcon = document.getElementById('feedbackIcon');
const feedbackText = document.getElementById('feedbackText');
const feedbackExplanation = document.getElementById('feedbackExplanation');
const nextBtn = document.getElementById('nextBtn');
const scoreNumber = document.getElementById('scoreNumber');
const resultsMessage = document.getElementById('resultsMessage');
const restartBtn = document.getElementById('restartBtn');

// Initialize quiz
function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    quizCompleted = false;
    showQuestion();
    updateProgress();
}

// Show current question
function showQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';
    
    currentQuestion.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => selectAnswer(option, index));
        optionsContainer.appendChild(optionBtn);
    });
    
    // Show question section, hide others
    questionSection.style.display = 'block';
    feedbackSection.style.display = 'none';
    resultsSection.style.display = 'none';
    
    // Add animation
    questionSection.classList.add('fade-in');
}

// Handle answer selection
function selectAnswer(selectedOption, optionIndex) {
    if (selectedAnswer !== null) return; // Prevent multiple selections
    
    selectedAnswer = selectedOption;
    const currentQuestion = quizData[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.answer;
    
    if (isCorrect) {
        score++;
    }
    
    // Disable all option buttons
    const optionBtns = optionsContainer.querySelectorAll('.option-btn');
    optionBtns.forEach((btn, index) => {
        btn.disabled = true;
        btn.classList.add('disabled');
        
        if (btn.textContent === currentQuestion.answer) {
            btn.classList.add('correct');
        } else if (btn.textContent === selectedOption && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    // Show feedback after a short delay
    setTimeout(() => {
        showFeedback(isCorrect, selectedOption, currentQuestion.answer);
    }, 500);
}

// Show feedback for selected answer
function showFeedback(isCorrect, selectedOption, correctAnswer) {
    feedbackIcon.className = `feedback-icon ${isCorrect ? 'correct' : 'incorrect'}`;
    feedbackText.className = `feedback-text ${isCorrect ? 'correct' : 'incorrect'}`;
    feedbackText.textContent = isCorrect ? 'Correct!' : 'Incorrect!';
    
    if (isCorrect) {
        feedbackExplanation.textContent = `Great job! "${selectedOption}" is the right answer.`;
    } else {
        feedbackExplanation.textContent = `The correct answer is "${correctAnswer}". Keep learning!`;
    }
    
    // Show feedback section
    questionSection.style.display = 'none';
    feedbackSection.style.display = 'block';
    feedbackSection.classList.add('slide-in');
}

// Move to next question
function nextQuestion() {
    currentQuestionIndex++;
    selectedAnswer = null;
    
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
        updateProgress();
    } else {
        showResults();
    }
}

// Update progress bar and text
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
}

// Show final results
function showResults() {
    const percentage = Math.round((score / quizData.length) * 100);
    
    scoreNumber.textContent = score;
    
    let message = '';
    if (percentage >= 90) {
        message = 'Excellent! You\'re a Billions Network expert! 🚀';
    } else if (percentage >= 80) {
        message = 'Great job! You have a solid understanding of Billions Network! 👍';
    } else if (percentage >= 70) {
        message = 'Good work! You know quite a bit about Billions Network! 💪';
    } else if (percentage >= 60) {
        message = 'Not bad! Keep learning about Billions Network! 📚';
    } else {
        message = 'Keep studying! Billions Network has a lot to offer! 🌟';
    }
    
    resultsMessage.textContent = message;
    
    // Hide other sections, show results
    questionSection.style.display = 'none';
    feedbackSection.style.display = 'none';
    resultsSection.style.display = 'block';
    resultsSection.classList.add('fade-in');
    
    quizCompleted = true;
}

// Restart quiz
function restartQuiz() {
    initQuiz();
}

// Event listeners
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (quizCompleted) return;
    
    if (e.key >= '1' && e.key <= '4' && selectedAnswer === null) {
        const optionIndex = parseInt(e.key) - 1;
        const currentQuestion = quizData[currentQuestionIndex];
        if (optionIndex < currentQuestion.options.length) {
            selectAnswer(currentQuestion.options[optionIndex], optionIndex);
        }
    } else if (e.key === 'Enter' && selectedAnswer !== null) {
        nextQuestion();
    }
});

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', initQuiz);

// Add some interactive effects
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to option buttons
    optionsContainer.addEventListener('mouseover', (e) => {
        if (e.target.classList.contains('option-btn') && !e.target.disabled) {
            e.target.style.transform = 'translateY(-2px)';
        }
    });
    
    optionsContainer.addEventListener('mouseout', (e) => {
        if (e.target.classList.contains('option-btn')) {
            e.target.style.transform = 'translateY(0)';
        }
    });
});

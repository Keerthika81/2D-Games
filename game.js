// Game Logic for LearnlishPlay English Learning Game

// Game state variables
let currentScore = 0;
let currentLevel = 1;
let currentMode = null;
let currentQuestion = null;
let correctAnswers = 0;
let totalQuestions = 0;
let difficulty = 'medium'; // Default difficulty
let soundEnabled = true;
let selectedWords = [];

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    vocab: document.getElementById('vocab-screen'),
    sentence: document.getElementById('sentence-screen'),
    result: document.getElementById('result-screen')
};

const scoreDisplay = document.getElementById('score');
const levelDisplay = document.getElementById('level');
const wordDisplay = document.getElementById('word-display');
const optionsContainer = document.getElementById('options-container');
const sentencePrompt = document.getElementById('sentence-prompt');
const wordBank = document.getElementById('word-bank');
const sentenceBuilder = document.getElementById('sentence-builder');
const checkSentenceBtn = document.getElementById('check-sentence');

const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const finalScoreDisplay = document.getElementById('final-score');
const correctAnswersDisplay = document.getElementById('correct-answers');

const helpModal = document.getElementById('help-modal');
const settingsModal = document.getElementById('settings-modal');
const difficultySelect = document.getElementById('difficulty');
const soundToggle = document.getElementById('sound-toggle');

// Event Listeners
document.getElementById('vocab-mode').addEventListener('click', () => startGame('vocab'));
document.getElementById('sentence-mode').addEventListener('click', () => startGame('sentence'));
document.getElementById('check-sentence').addEventListener('click', checkSentence);
document.getElementById('play-again').addEventListener('click', playAgain);
document.getElementById('back-to-menu').addEventListener('click', backToMenu);

document.getElementById('help-btn').addEventListener('click', () => toggleModal(helpModal, true));
document.getElementById('settings-btn').addEventListener('click', () => toggleModal(settingsModal, true));
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', (e) => toggleModal(e.target.closest('.modal'), false));
});

document.getElementById('save-settings').addEventListener('click', saveSettings);

// Game initialization
function init() {
    // Load saved settings if available
    loadSettings();
    
    // Set up event listeners for closing modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === helpModal) toggleModal(helpModal, false);
        if (e.target === settingsModal) toggleModal(settingsModal, false);
    });
}

// Start the game in the selected mode
function startGame(mode) {
    currentMode = mode;
    currentScore = 0;
    correctAnswers = 0;
    totalQuestions = 0;
    updateScore();
    
    // Hide all screens and show the appropriate one
    hideAllScreens();
    screens[mode].classList.add('active');
    
    // Start the appropriate game mode
    if (mode === 'vocab') {
        loadVocabQuestion();
    } else if (mode === 'sentence') {
        loadSentenceQuestion();
    }
}

// Load a vocabulary question
function loadVocabQuestion() {
    // Map difficulty setting to level
    let difficultyLevel;
    switch(difficulty) {
        case 'easy':
            difficultyLevel = 'level1'; // Ambiguous, Benevolent, Concise, etc.
            break;
        case 'medium':
            difficultyLevel = 'level2'; // Stakeholder, Deliverable, Synergy, etc.
            break;
        case 'hard':
            difficultyLevel = 'level3'; // Abstruse, Bellicose, Circumlocution, etc.
            break;
        case 'expert':
            difficultyLevel = 'level4'; // Due Diligence, Amortization, Procurement, etc.
            break;
        case 'master':
            difficultyLevel = 'level5'; // Fiduciary, Acquisition, Indemnification, etc.
            break;
        default:
            difficultyLevel = 'level2'; // Default to level2 if unknown
    }
    
    // Get random question from the appropriate difficulty level
    const questions = vocabularyData[difficultyLevel];
    const randomIndex = Math.floor(Math.random() * questions.length);
    currentQuestion = questions[randomIndex];
    totalQuestions++;
    
    // Display the word
    wordDisplay.textContent = currentQuestion.word;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Shuffle the options
    const shuffledOptions = [...currentQuestion.options];
    shuffleArray(shuffledOptions);
    
    // Create and display the options
    shuffledOptions.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.dataset.index = index;
        optionElement.addEventListener('click', selectVocabOption);
        optionsContainer.appendChild(optionElement);
    });
}

// Load a sentence formation question
function loadSentenceQuestion() {
    // Map difficulty setting to level
    let difficultyLevel;
    switch(difficulty) {
        case 'easy':
            difficultyLevel = 'level1'; // Ambiguous, Benevolent, Concise, etc.
            break;
        case 'medium':
            difficultyLevel = 'level2'; // Stakeholder, Deliverable, Synergy, etc.
            break;
        case 'hard':
            difficultyLevel = 'level3'; // Abstruse, Bellicose, Circumlocution, etc.
            break;
        case 'expert':
            difficultyLevel = 'level4'; // Due Diligence, Amortization, Procurement, etc.
            break;
        case 'master':
            difficultyLevel = 'level5'; // Fiduciary, Acquisition, Indemnification, etc.
            break;
        default:
            difficultyLevel = 'level2'; // Default to level2 if unknown
    }
    
    // Get random question from the appropriate difficulty level
    const questions = sentenceData[difficultyLevel];
    const randomIndex = Math.floor(Math.random() * questions.length);
    currentQuestion = questions[randomIndex];
    totalQuestions++;
    selectedWords = [];
    
    // Display the prompt
    sentencePrompt.textContent = currentQuestion.prompt;
    
    // Clear previous word bank and sentence builder
    wordBank.innerHTML = '';
    sentenceBuilder.innerHTML = '';
    
    // Shuffle the words
    const shuffledWords = [...currentQuestion.words];
    shuffleArray(shuffledWords);
    
    // Create and display the word tiles
    shuffledWords.forEach((word, index) => {
        const wordTile = document.createElement('div');
        wordTile.classList.add('word-tile');
        wordTile.textContent = word;
        wordTile.dataset.index = index;
        wordTile.dataset.word = word;
        wordTile.addEventListener('click', selectWord);
        wordBank.appendChild(wordTile);
    });
}

// Handle vocabulary option selection
function selectVocabOption(e) {
    // Remove selected class from all options
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
        option.removeEventListener('click', selectVocabOption);
    });
    
    // Add selected class to the clicked option
    e.target.classList.add('selected');
    
    // Check if the answer is correct
    const isCorrect = e.target.textContent === currentQuestion.correctDefinition;
    
    // Apply appropriate class and update score
    if (isCorrect) {
        e.target.classList.add('correct');
        currentScore += 10;
        correctAnswers++;
        playSound('correct');
    } else {
        e.target.classList.add('incorrect');
        // Find and highlight the correct answer
        document.querySelectorAll('.option').forEach(option => {
            if (option.textContent === currentQuestion.correctDefinition) {
                option.classList.add('correct');
            }
        });
        playSound('incorrect');
    }
    
    updateScore();
    
    // Load next question after a delay
    setTimeout(() => {
        if (totalQuestions < 10) {
            loadVocabQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

// Handle word selection for sentence formation
function selectWord(e) {
    const wordTile = e.target;
    
    // If the word is already used, do nothing
    if (wordTile.classList.contains('used')) return;
    
    // Mark the word as used
    wordTile.classList.add('used');
    
    // Add the word to the selected words array
    const word = wordTile.dataset.word;
    selectedWords.push(word);
    
    // Create a builder tile and add it to the sentence builder
    const builderTile = document.createElement('div');
    builderTile.classList.add('builder-tile');
    builderTile.textContent = word;
    builderTile.dataset.originalIndex = wordTile.dataset.index;
    builderTile.addEventListener('click', removeWord);
    sentenceBuilder.appendChild(builderTile);
    
    playSound('click');
}

// Handle removing a word from the sentence builder
function removeWord(e) {
    const builderTile = e.target;
    const originalIndex = builderTile.dataset.originalIndex;
    
    // Find the original word tile and mark it as unused
    document.querySelectorAll('.word-tile').forEach(tile => {
        if (tile.dataset.index === originalIndex) {
            tile.classList.remove('used');
        }
    });
    
    // Remove the word from the selected words array
    const wordIndex = selectedWords.indexOf(builderTile.textContent);
    if (wordIndex !== -1) {
        selectedWords.splice(wordIndex, 1);
    }
    
    // Remove the builder tile
    builderTile.remove();
    
    playSound('click');
}

// Check if the formed sentence is correct
function checkSentence() {
    const userSentence = selectedWords.join(' ');
    const correctSentence = currentQuestion.correctSentence;
    
    // Check if the answer is correct (ignoring case)
    const isCorrect = userSentence.toLowerCase() === correctSentence.toLowerCase();
    
    // Update score and provide feedback
    if (isCorrect) {
        currentScore += 20;
        correctAnswers++;
        playSound('correct');
        
        // Visual feedback
        sentenceBuilder.style.borderColor = '#4caf50';
        sentenceBuilder.style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
    } else {
        playSound('incorrect');
        
        // Visual feedback
        sentenceBuilder.style.borderColor = '#f44336';
        sentenceBuilder.style.backgroundColor = 'rgba(244, 67, 54, 0.1)';
        
        // Show the correct sentence after a delay
        setTimeout(() => {
            alert(`The correct sentence is: ${correctSentence}`);
        }, 500);
    }
    
    updateScore();
    
    // Load next question after a delay
    setTimeout(() => {
        sentenceBuilder.style.borderColor = '#ccc';
        sentenceBuilder.style.backgroundColor = '#f9f9f9';
        
        if (totalQuestions < 8) {
            loadSentenceQuestion();
        } else {
            showResults();
        }
    }, 2000);
}

// Show the results screen
function showResults() {
    hideAllScreens();
    screens.result.classList.add('active');
    
    // Update level based on score
    if (currentScore >= 70) {
        currentLevel++;
    }
    
    // Update level display
    levelDisplay.textContent = currentLevel;
    
    // Set result screen content
    if (correctAnswers >= totalQuestions * 0.8) {
        resultTitle.textContent = 'Excellent Job!';
        resultMessage.textContent = 'You have an impressive command of English!';
    } else if (correctAnswers >= totalQuestions * 0.6) {
        resultTitle.textContent = 'Good Job!';
        resultMessage.textContent = 'You have a good understanding of English!';
    } else {
        resultTitle.textContent = 'Keep Practicing!';
        resultMessage.textContent = 'With more practice, you will improve your English skills!';
    }
    
    finalScoreDisplay.textContent = currentScore;
    correctAnswersDisplay.textContent = `${correctAnswers}/${totalQuestions}`;
}

// Play again with the same mode
function playAgain() {
    startGame(currentMode);
}

// Go back to the main menu
function backToMenu() {
    hideAllScreens();
    screens.start.classList.add('active');
}

// Save user settings
function saveSettings() {
    difficulty = difficultySelect.value;
    soundEnabled = soundToggle.checked;
    
    // Save settings to local storage
    localStorage.setItem('learnlishplay_difficulty', difficulty);
    localStorage.setItem('learnlishplay_sound', soundEnabled);
    
    toggleModal(settingsModal, false);
}

// Load user settings
function loadSettings() {
    const savedDifficulty = localStorage.getItem('learnlishplay_difficulty');
    const savedSound = localStorage.getItem('learnlishplay_sound');
    
    if (savedDifficulty) {
        difficulty = savedDifficulty;
        difficultySelect.value = difficulty;
    }
    
    if (savedSound !== null) {
        soundEnabled = savedSound === 'true';
        soundToggle.checked = soundEnabled;
    }
}

// Helper Functions

// Hide all game screens
function hideAllScreens() {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
}

// Update the score display
function updateScore() {
    scoreDisplay.textContent = currentScore;
}

// Toggle modal visibility
function toggleModal(modal, show) {
    modal.style.display = show ? 'flex' : 'none';
}

// Shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Play sound effects
function playSound(type) {
    if (!soundEnabled) return;
    
    // In a real implementation, you would create and play actual sound effects
    // For this example, we'll just log the sound type
    console.log(`Playing ${type} sound`);
    
    // Example of how to implement actual sounds:
    /*
    const sound = new Audio();
    switch(type) {
        case 'correct':
            sound.src = 'sounds/correct.mp3';
            break;
        case 'incorrect':
            sound.src = 'sounds/incorrect.mp3';
            break;
        case 'click':
            sound.src = 'sounds/click.mp3';
            break;
    }
    sound.play();
    */
}

// Initialize the game
init();
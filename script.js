const QUOTES = [
    "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little.",
    "The machinery of the world is too complex for any one person to fully grasp, but we must try to understand the pieces.",
    "In the beginning the Universe was created. This has made a lot of people very angry and been widely regarded as a bad move.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "A designer knows he has achieved perfection not when there is nothing left to add, but when there is nothing left to take away."
];

const quoteDisplayElement = document.getElementById('quote-display');
const quoteInputElement = document.getElementById('quote-input');
const timerElement = document.getElementById('time');
const wpmElement = document.getElementById('wpm');
const restartBtn = document.getElementById('restart-btn');

let timerInterval;
let startTime;
let isTyping = false;

const renderNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    const quote = QUOTES[randomIndex];

    quoteDisplayElement.innerHTML = '';

    quote.split('').forEach(char => {
        const charSpan = document.createElement('span');
        charSpan.innerText = char;
        charSpan.classList.add('char');
        quoteDisplayElement.appendChild(charSpan);
    });

    quoteInputElement.value = '';
    resetTestState();

    updateCursorPosition(0);
};

quoteInputElement.addEventListener('input', () => {
    if (!isTyping && quoteInputElement.value.length > 0) {
        startTimer();
        isTyping = true;
    }

    const arrayQuoteNodes = quoteDisplayElement.querySelectorAll('span');
    const typedValueArray = quoteInputElement.value.split('');

    let correctChars = 0;
    let isTestComplete = true;

    arrayQuoteNodes.forEach((charSpan, index) => {
        const typedChar = typedValueArray[index];

        if (typedChar == null) {
            charSpan.classList.remove('correct', 'incorrect');
            isTestComplete = false;
        } else if (typedChar === charSpan.innerText) {
            charSpan.classList.add('correct');
            charSpan.classList.remove('incorrect');
            correctChars++;
        } else {
            charSpan.classList.remove('correct');
            charSpan.classList.add('incorrect');
            isTestComplete = false;
        }
    });

    updateCursorPosition(typedValueArray.length);

    const timeElapsedSec = parseInt(timerElement.innerText, 10);
    if (timeElapsedSec > 0) {
        const timeElapsedMin = timeElapsedSec / 60;
        const currentWpm = Math.round((correctChars / 5) / timeElapsedMin);
        wpmElement.innerText = currentWpm;
    }

    if (isTestComplete && typedValueArray.length === arrayQuoteNodes.length) {
        clearInterval(timerInterval);
        quoteInputElement.disabled = true;
        document.querySelector('.current-char')?.classList.remove('current-char');
    }
});

const updateCursorPosition = (currentIndex) => {
    document.querySelectorAll('.current-char').forEach(el => el.classList.remove('current-char'));

    const charSpans = quoteDisplayElement.querySelectorAll('span');
    if (currentIndex < charSpans.length) {
        charSpans[currentIndex].classList.add('current-char');
    }
};

const startTimer = () => {
    timerElement.innerText = '0';
    startTime = new Date();

    timerInterval = setInterval(() => {
        timerElement.innerText = getElapsedTimeInSeconds();
    }, 1000);
};

const getElapsedTimeInSeconds = () => {
    return Math.floor((new Date() - startTime) / 1000);
};

const resetTestState = () => {
    clearInterval(timerInterval);
    isTyping = false;
    timerElement.innerText = '0';
    wpmElement.innerText = '0';
    quoteInputElement.disabled = false;
    quoteInputElement.focus();
};

restartBtn.addEventListener('click', renderNewQuote);

renderNewQuote();

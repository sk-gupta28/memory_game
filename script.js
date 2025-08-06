const board = document.getElementById('game-board');
const restartBtn = document.getElementById('restart');
const timerDisplay = document.getElementById('timer');
const resultMessage = document.getElementById('result-message');
const themeSelect = document.getElementById('theme-select');

let symbols = [];
let firstCard, secondCard;
let lockBoard = false;
let matchedCount = 0;
let timer;
let time = 0;

// Themes
const themes = {
  fruits: ['🍎', '🍌', '🍇', '🍉', '🍓', '🍍', '🥝', '🍒'],
  animals: ['🐶', '🐱', '🐰', '🐯', '🦁', '🐷', '🐸', '🐵'],
  emoji: ['😀', '😎', '😜', '🤖', '👻', '🥶', '😡', '😍']
};

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function createBoard(theme = 'fruits') {
  clearInterval(timer);
  resetTimer();
  resultMessage.textContent = '';
  board.innerHTML = '';
  firstCard = secondCard = null;
  lockBoard = false;
  matchedCount = 0;

  symbols = [...themes[theme], ...themes[theme]];
  const shuffled = shuffle(symbols);

  shuffled.forEach(symbol => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="front">${symbol}</div>
      <div class="back">❓</div>
    `;
    card.addEventListener('click', flipCard);
    board.appendChild(card);
  });

  startTimer();
}

function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add('flip');

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

function checkMatch() {
  const isMatch = firstCard.querySelector('.front').textContent ===
                  secondCard.querySelector('.front').textContent;

  if (isMatch) {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    matchedCount += 2;
    resetBoard();
    checkWin();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove('flip');
      secondCard.classList.remove('flip');
      resetBoard();
    }, 800);
  }
}

function resetBoard() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

function checkWin() {
  if (matchedCount === symbols.length) {
    clearInterval(timer);
    resultMessage.textContent = `🎉 You Win in ${formatTime(time)}!`;
  }
}

function startTimer() {
  time = 0;
  timer = setInterval(() => {
    time++;
    timerDisplay.textContent = `⏱ ${formatTime(time)}`;
  }, 1000);
}

function resetTimer() {
  time = 0;
  timerDisplay.textContent = '⏱ 00:00';
}

function formatTime(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

restartBtn.addEventListener('click', () => createBoard(themeSelect.value));
themeSelect.addEventListener('change', () => createBoard(themeSelect.value));

// Start game
createBoard('fruits');

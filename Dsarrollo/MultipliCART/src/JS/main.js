

// Scirp.js de Juank


let playerNames = [];
let playerScores = [];
let playerLevels = [];
let playerErrors = [];
let currentTurn = 0;
let timerInterval;

function askNames() {
  const numPlayers = parseInt(document.getElementById('numPlayers').value);
  const nameInputs = document.getElementById('nameInputs');
  nameInputs.innerHTML = '';

  for (let i = 0; i < numPlayers; i++) {
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = `Nombre del jugador ${i + 1}`;
    input.id = `playerName-${i}`;
    nameInputs.appendChild(input);
    nameInputs.appendChild(document.createElement('br'));
  }

  document.getElementById('startGameBtn').style.display = 'inline-block';
}

function setupPlayers() {
  const numPlayers = parseInt(document.getElementById('numPlayers').value);
  const gameBoard = document.getElementById('gameBoard');
  gameBoard.innerHTML = '';
  playerNames = [];
  playerScores = [];
  playerLevels = [];
  playerErrors = [];

  for (let i = 0; i < numPlayers; i++) {
    const name = document.getElementById(`playerName-${i}`).value || `Jugador ${i + 1}`;
    playerNames.push(name);
    playerScores.push(0);
    playerLevels.push(1);
    playerErrors.push(0);

    const playerDiv = document.createElement('div');
    playerDiv.className = 'player-column';
    playerDiv.innerHTML = `
      <div class="question" id="question-${i}">?</div>
      <div class="score" id="score-${i}">${name}: 0 pts | Nivel 1</div>
      <input type="number" id="answer-${i}" placeholder="Tu respuesta" disabled />
      <button id="btn-${i}" onclick="checkAnswer(${i})" disabled>Responder</button>
      <div class="cat-image" id="cat-${i}" style="background-image: url('img/gato0.png');"></div>
    `;
    gameBoard.appendChild(playerDiv);
  }

  document.getElementById('nextTurnBtn').style.display = 'inline-block';
  startTurn();
}

function startTurn() {
  const totalPlayers = playerNames.length;

  // Reset inputs
  for (let i = 0; i < totalPlayers; i++) {
    document.getElementById(`answer-${i}`).disabled = true;
    document.getElementById(`btn-${i}`).disabled = true;
  }

  // Activar turno actual
  generateQuestion(currentTurn);
  document.getElementById(`answer-${currentTurn}`).disabled = false;
  document.getElementById(`btn-${currentTurn}`).disabled = false;

  startTimer(currentTurn);
}

function generateQuestion(playerIndex) {
  const level = playerLevels[playerIndex];
  const tables = getTablesForLevel(level);
  const a = tables[Math.floor(Math.random() * tables.length)];
  const b = Math.floor(Math.random() * 10) + 1;
  const questionText = `${a} × ${b}`;
  const questionElement = document.getElementById(`question-${playerIndex}`);
  questionElement.textContent = questionText;
  questionElement.dataset.answer = a * b;
}

function checkAnswer(playerIndex) {
  clearInterval(timerInterval);
  const input = document.getElementById(`answer-${playerIndex}`);
  const userAnswer = parseInt(input.value);
  const correctAnswer = parseInt(document.getElementById(`question-${playerIndex}`).dataset.answer);

  if (userAnswer === correctAnswer) {
    playerScores[playerIndex]++;
    if (playerScores[playerIndex] % 5 === 0 && playerLevels[playerIndex] < 12) {
      playerLevels[playerIndex]++;
    }
    updateScore(playerIndex);
    showConfetti();
  } else {
    playerErrors[playerIndex]++;
    updateCatImage(playerIndex);
  }

  input.value = '';
  currentTurn = (currentTurn + 1) % playerNames.length;
}

function updateScore(playerIndex) {
  const scoreElement = document.getElementById(`score-${playerIndex}`);
  scoreElement.textContent = `${playerNames[playerIndex]}: ${playerScores[playerIndex]} pts | Nivel ${playerLevels[playerIndex]}`;
}

function updateCatImage(playerIndex) {
  const errorCount = playerErrors[playerIndex];
  const catElement = document.getElementById(`cat-${playerIndex}`);
  const imagePath = `img/gato${Math.min(errorCount, 6)}.png`;
  catElement.style.backgroundImage = `url('${imagePath}')`;
}

function getTablesForLevel(level) {
  const levelTables = {
    1: [2],
    2: [3],
    3: [4],
    4: [2, 3, 4],
    5: [5],
    6: [6],
    7: [2, 3, 4, 5, 6],
    8: [7],
    9: [8],
    10: [6, 7, 8],
    11: [9],
    12: [2, 3, 4, 5, 6, 7, 8, 9]
  };
  return levelTables[level] || [2];
}

function startTimer(playerIndex) {
  const bar = document.getElementById('timerBar');
  let time = 60;
  timerInterval = setInterval(() => {
    time--;
    bar.style.width = `${(time / 60) * 300}px`;
    if (time > 40) bar.style.backgroundColor = 'green';
    else if (time > 20) bar.style.backgroundColor = 'yellow';
    else bar.style.backgroundColor = 'red';

    if (time <= 0) {
      clearInterval(timerInterval);
      playerErrors[playerIndex]++;
      updateCatImage(playerIndex);
      currentTurn = (currentTurn + 1) % playerNames.length;
    }
  }, 1000);
}

function showConfetti() {
  for (let i = 0; i < 20; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = `${Math.random() * window.innerWidth}px`;
    confetti.style.top = '0px';
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 1000);
  }
}

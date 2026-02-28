// Game State
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let autoRefresh = false;

// Player Info
let player1Name = 'Player 1';
let player2Name = 'Player 2';
let player1Score = 0;
let player2Score = 0;
let drawScore = 0;

// Winning Combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// DOM Elements
const cells = document.querySelectorAll('.board-cell');
const modal = document.getElementById('gameModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalBtn = document.getElementById('modalBtn');
const refreshBtn = document.getElementById('refreshBtn');
const autoRefreshCheckbox = document.getElementById('autoRefresh');
const setNamesBtn = document.getElementById('setNamesBtn');
const player1Input = document.getElementById('player1Name');
const player2Input = document.getElementById('player2Name');

// Event Listeners
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

refreshBtn.addEventListener('click', resetGame);
autoRefreshCheckbox.addEventListener('change', (e) => {
    autoRefresh = e.target.checked;
});
setNamesBtn.addEventListener('click', setPlayerNames);
modalBtn.addEventListener('click', closeModal);

// Handle Cell Click
function handleCellClick(e) {
    const cell = e.target;
    const index = parseInt(cell.getAttribute('data-index'));

    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }

    // Update game state
    gameBoard[index] = currentPlayer;
    
    // Update UI
    cell.textContent = currentPlayer;
    cell.classList.add('active');
    cell.classList.add(currentPlayer.toLowerCase());

    // Check for winner
    if (checkWinner()) {
        const winnerName = currentPlayer === 'X' ? player1Name : player2Name;
        updateScore('winner');
        showModal('🎉 VICTORY! 🎉', `${winnerName} wins the game!`);
        gameActive = false;
        return;
    }

    // Check for draw
    if (gameBoard.every(cell => cell !== '')) {
        updateScore('draw');
        showModal('🤝 IT\'S A DRAW! 🤝', 'Great game! Neither player won.');
        gameActive = false;
        
        if (autoRefresh) {
            setTimeout(resetGame, 1500);
        }
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updatePlayerDisplay();
}

// Check for Winner
function checkWinner() {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            return true;
        }
    }
    return false;
}

// Update Player Display
function updatePlayerDisplay() {
    const displayName = currentPlayer === 'X' ? `${player1Name} (X)` : `${player2Name} (O)`;
    document.getElementById('currentPlayerDisplay').textContent = displayName;
}

// Update Score
function updateScore(type) {
    if (type === 'winner') {
        if (currentPlayer === 'X') {
            player1Score++;
        } else {
            player2Score++;
        }
    } else if (type === 'draw') {
        drawScore++;
    }
    updateScoreBoard();
}

// Update Score Board
function updateScoreBoard() {
    document.getElementById('player1Score').textContent = `${player1Name}: ${player1Score}`;
    document.getElementById('player2Score').textContent = `${player2Name}: ${player2Score}`;
    document.getElementById('drawScore').textContent = drawScore;
    document.getElementById('player1NameDisplay').textContent = player1Name;
    document.getElementById('player2NameDisplay').textContent = player2Name;
}

// Set Player Names
function setPlayerNames() {
    const name1 = player1Input.value.trim();
    const name2 = player2Input.value.trim();

    if (name1) player1Name = name1;
    if (name2) player2Name = name2;

    updatePlayerDisplay();
    updateScoreBoard();
}

// Show Modal
function showModal(title, message) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.classList.add('show');
}

// Close Modal
function closeModal() {
    modal.classList.remove('show');
}

// Reset Game
function resetGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('active', 'x', 'o');
    });
    
    closeModal();
    updatePlayerDisplay();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updatePlayerDisplay();
    updateScoreBoard();
});
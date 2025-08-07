// Variables para almacenar los elementos del DOM
const userScoreElement = document.getElementById('user-score');
const computerScoreElement = document.getElementById('computer-score');
const resultElement = document.querySelector('.result p');
const rockElement = document.getElementById('rock');
const paperElement = document.getElementById('paper');
const scissorsElement = document.getElementById('scissors');
const userChoiceDisplay = document.getElementById('user-choice-display');
const computerChoiceDisplay = document.getElementById('computer-choice-display');
const resetButton = document.getElementById('reset-btn');

// Variables para almacenar los puntajes
let userScore = 0;
let computerScore = 0;

// Función para obtener la elección aleatoria de la computadora
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

// Función para convertir la elección en un ícono
function convertToIcon(choice) {
    if (choice === 'rock') return '<i class="fas fa-hand-rock"></i>';
    if (choice === 'paper') return '<i class="fas fa-hand-paper"></i>';
    if (choice === 'scissors') return '<i class="fas fa-hand-scissors"></i>';
    return '<i class="fas fa-question"></i>';
}

// Función para mostrar las elecciones en la pantalla
function displayChoices(userChoice, computerChoice) {
    // Mostrar la elección del usuario
    userChoiceDisplay.innerHTML = convertToIcon(userChoice);
    userChoiceDisplay.className = 'display';
    userChoiceDisplay.classList.add('shake');
    
    // Mostrar la elección de la computadora después de un breve retraso
    computerChoiceDisplay.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    
    setTimeout(() => {
        computerChoiceDisplay.innerHTML = convertToIcon(computerChoice);
        computerChoiceDisplay.className = 'display';
        computerChoiceDisplay.classList.add('shake');
    }, 500);
}

// Función para actualizar el puntaje
function updateScore() {
    userScoreElement.textContent = userScore;
    computerScoreElement.textContent = computerScore;
}

// Función para determinar el ganador
function determineWinner(userChoice, computerChoice) {
    // Remover clases de animación previas
    userChoiceDisplay.classList.remove('winner');
    computerChoiceDisplay.classList.remove('winner');
    
    // Empate
    if (userChoice === computerChoice) {
        resultElement.textContent = '¡Empate!';
        resultElement.style.backgroundColor = '#FFD700';
        resultElement.style.color = '#333';
        return;
    }
    
    // Usuario gana
    if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        userScore++;
        resultElement.textContent = '¡Ganaste!';
        resultElement.style.backgroundColor = '#1DD1A1';
        resultElement.style.color = 'white';
        userChoiceDisplay.classList.add('winner');
        return;
    }
    
    // Computadora gana
    computerScore++;
    resultElement.textContent = '¡Perdiste!';
    resultElement.style.backgroundColor = '#FF6B6B';
    resultElement.style.color = 'white';
    computerChoiceDisplay.classList.add('winner');
}

// Función principal para jugar
function play(userChoice) {
    const computerChoice = getComputerChoice();
    
    // Mostrar las elecciones
    displayChoices(userChoice, computerChoice);
    
    // Determinar el ganador después de un breve retraso
    setTimeout(() => {
        determineWinner(userChoice, computerChoice);
        updateScore();
    }, 1000);
}

// Función para reiniciar el juego
function resetGame() {
    userScore = 0;
    computerScore = 0;
    updateScore();
    resultElement.textContent = '¡Elige una opción para comenzar!';
    resultElement.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
    resultElement.style.color = 'white';
    userChoiceDisplay.innerHTML = '<i class="fas fa-question"></i>';
    computerChoiceDisplay.innerHTML = '<i class="fas fa-question"></i>';
    userChoiceDisplay.className = 'display';
    computerChoiceDisplay.className = 'display';
}

// Event listeners para las opciones del jugador
rockElement.addEventListener('click', () => {
    rockElement.classList.add('pop');
    setTimeout(() => rockElement.classList.remove('pop'), 300);
    play('rock');
});

paperElement.addEventListener('click', () => {
    paperElement.classList.add('pop');
    setTimeout(() => paperElement.classList.remove('pop'), 300);
    play('paper');
});

scissorsElement.addEventListener('click', () => {
    scissorsElement.classList.add('pop');
    setTimeout(() => scissorsElement.classList.remove('pop'), 300);
    play('scissors');
});

// Event listener para el botón de reinicio
resetButton.addEventListener('click', resetGame);

// Inicializar el juego
resetGame();
// Game State
const gameState = {
    balance: 1000,
    totalWins: 0,
    totalLoss: 0,
    isSpinning: false
};

// Symbols dan rewards
const symbols = ['🍒', '🍋', '🍊', '⭐', '💎'];
const symbolRewards = {
    '🍒': 10,
    '🍋': 15,
    '🍊': 20,
    '⭐': 50,
    '💎': 100
};

// DOM Elements
const balanceDisplay = document.getElementById('balance');
const totalWinsDisplay = document.getElementById('totalWins');
const totalLossDisplay = document.getElementById('totalLoss');
const reel1 = document.getElementById('reel1');
const reel2 = document.getElementById('reel2');
const reel3 = document.getElementById('reel3');
const spinBtn = document.getElementById('spinBtn');
const resetBtn = document.getElementById('resetBtn');
const betAmountInput = document.getElementById('betAmount');
const resultMessage = document.getElementById('resultMessage');
const resultDetails = document.getElementById('resultDetails');
const resultSection = document.querySelector('.result-section');

// Event Listeners
spinBtn.addEventListener('click', spin);
resetBtn.addEventListener('click', resetGame);

// Preset bet buttons
document.querySelectorAll('.btn-preset').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const bet = e.target.dataset.bet;
        betAmountInput.value = bet;
    });
});

// Update display
function updateDisplay() {
    balanceDisplay.textContent = '$' + gameState.balance;
    totalWinsDisplay.textContent = '$' + gameState.totalWins;
    totalLossDisplay.textContent = '$' + gameState.totalLoss;
}

// Spin function
function spin() {
    const bet = parseInt(betAmountInput.value);

    // Validation
    if (!bet || bet < 10) {
        alert('Minimal taruhan $10!');
        return;
    }

    if (bet > gameState.balance) {
        alert('Saldo tidak cukup! Saldo Anda: $' + gameState.balance);
        return;
    }

    if (gameState.isSpinning) {
        return;
    }

    // Start spinning
    gameState.isSpinning = true;
    spinBtn.disabled = true;
    resultSection.className = 'result-section';
    resultMessage.textContent = 'Memutar...';
    resultDetails.textContent = '';

    // Deduct bet from balance
    gameState.balance -= bet;
    updateDisplay();

    // Animate spinning
    spinReels();

    // Generate results
    setTimeout(() => {
        const result1 = symbols[Math.floor(Math.random() * symbols.length)];
        const result2 = symbols[Math.floor(Math.random() * symbols.length)];
        const result3 = symbols[Math.floor(Math.random() * symbols.length)];

        // Display results
        reel1.textContent = result1;
        reel2.textContent = result2;
        reel3.textContent = result3;

        // Check for wins
        checkWin(result1, result2, result3, bet);

        gameState.isSpinning = false;
        spinBtn.disabled = false;
    }, 1500);
}

// Animate spinning reels
function spinReels() {
    const spinDuration = 1500;
    const spinsPerSecond = 10;
    const totalSpins = (spinDuration / 1000) * spinsPerSecond;
    let currentSpin = 0;

    const spinInterval = setInterval(() => {
        if (currentSpin >= totalSpins) {
            clearInterval(spinInterval);
            return;
        }

        reel1.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        reel2.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        reel3.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        currentSpin++;
    }, 1000 / spinsPerSecond);
}

// Check win conditions
function checkWin(symbol1, symbol2, symbol3, bet) {
    if (symbol1 === symbol2 && symbol2 === symbol3) {
        // All three match - WIN!
        const multiplier = symbolRewards[symbol1];
        const winAmount = bet * multiplier;
        
        gameState.balance += winAmount;
        gameState.totalWins += winAmount;

        if (symbol1 === '💎') {
            // JACKPOT!
            resultSection.className = 'result-section jackpot';
            resultMessage.textContent = '🎉 JACKPOT! 🎉';
            resultDetails.textContent = `Anda menang $${winAmount}! (${symbol1} x ${multiplier})`;
        } else {
            resultSection.className = 'result-section win';
            resultMessage.textContent = '🎊 MENANG! 🎊';
            resultDetails.textContent = `Anda menang $${winAmount}! (${symbol1} x ${multiplier})`;
        }
    } else if (symbol1 === symbol2 || symbol2 === symbol3 || symbol1 === symbol3) {
        // Two match - SMALL WIN
        const matchedSymbol = symbol1 === symbol2 ? symbol1 : (symbol2 === symbol3 ? symbol2 : symbol1);
        const multiplier = symbolRewards[matchedSymbol];
        const winAmount = bet * (multiplier / 2);

        gameState.balance += winAmount;
        gameState.totalWins += winAmount;

        resultSection.className = 'result-section win';
        resultMessage.textContent = '✨ Kecil Menang! ✨';
        resultDetails.textContent = `Anda menang $${Math.round(winAmount)}!`;
    } else {
        // No match - LOSS
        gameState.totalLoss += bet;
        resultSection.className = 'result-section loss';
        resultMessage.textContent = '😢 Kalah!';
        resultDetails.textContent = `Uang Anda berkurang $${bet}`;
    }

    updateDisplay();

    // Check game over
    if (gameState.balance <= 0) {
        resultMessage.textContent = '💸 GAME OVER! 💸';
        resultDetails.textContent = 'Saldo Anda habis!';
        spinBtn.disabled = true;
    }
}

// Reset game
function resetGame() {
    gameState.balance = 1000;
    gameState.totalWins = 0;
    gameState.totalLoss = 0;
    gameState.isSpinning = false;

    spinBtn.disabled = false;
    betAmountInput.value = 50;

    reel1.textContent = '🍒';
    reel2.textContent = '🍒';
    reel3.textContent = '🍒';

    resultSection.className = 'result-section';
    resultMessage.textContent = '';
    resultDetails.textContent = '';

    updateDisplay();
}

// Initial display
updateDisplay();

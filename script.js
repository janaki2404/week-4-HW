let count = 0;
const counterDisplay = document.getElementById('counter')

function updateDisplay() {
    counterDisplay.textContent = count;
}

function increase() {
    count++;
    updateDisplay();
}

function decrease() {
    count--;
    updateDisplay();
}

function reset() {
    count = 0;
    updateDisplay();
}

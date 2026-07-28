let count = 0;

const counterValue = document.getElementById('counter-value');
const decreaseBtn = document.getElementById('decrease');
const resetBtn = document.getElementById('reset');
const increaseBtn = document.getElementById('increase');
const themeToggle = document.getElementById('theme-toggle');

// Counter Logic
increaseBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

decreaseBtn.addEventListener('click', () => {
    count--;
    updateDisplay();
});

resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});

function updateDisplay() {
    counterValue.textContent = count;
    if (count > 0) {
        counterValue.style.color = "#50fa7b";
    } else if (count < 0) {
        counterValue.style.color = "#ff5555";
    } else {
        counterValue.style.color = "var(--text-color)";
    }
}

// Theme Toggle Logic
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = "☀️ Light Mode";
    }
});
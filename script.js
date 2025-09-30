// Theme Toggle Functionality
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.themeIcon = document.querySelector('.theme-icon');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        
        this.init();
    }
    
    init() {
        // Set initial theme
        this.setTheme(this.currentTheme);
        
        // Add event listener
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }
    
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.updateIcon(theme);
        localStorage.setItem('theme', theme);
        this.currentTheme = theme;
    }
    
    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }
    
    updateIcon(theme) {
        // Update icon and accessibility label
        if (theme === 'dark') {
            this.themeIcon.textContent = '◐';
            this.themeToggle.setAttribute('aria-label', 'Switch to light theme');
        } else {
            this.themeIcon.textContent = '◑';
            this.themeToggle.setAttribute('aria-label', 'Switch to dark theme');
        }
    }
}

// Stopwatch Functionality
class Stopwatch {
    constructor() {
        this.startButton = document.getElementById('start');
        this.stopButton = document.getElementById('stop');
        this.resetButton = document.getElementById('reset');
        this.timeDisplay = document.getElementById('time');
        
        this.startTime = 0;
        this.elapsedTime = 0;
        this.timerInterval = null;
        this.isRunning = false;
        
        this.init();
    }
    
    init() {
        this.startButton.addEventListener('click', () => this.start());
        this.stopButton.addEventListener('click', () => this.stop());
        this.resetButton.addEventListener('click', () => this.reset());
        
        this.updateDisplay();
    }
    
    start() {
        if (!this.isRunning) {
            this.startTime = Date.now() - this.elapsedTime;
            this.timerInterval = setInterval(() => this.updateTime(), 10);
            this.isRunning = true;
            
            // Update button states
            this.startButton.disabled = true;
            this.stopButton.disabled = false;
        }
    }
    
    stop() {
        if (this.isRunning) {
            clearInterval(this.timerInterval);
            this.isRunning = false;
            
            // Update button states
            this.startButton.disabled = false;
            this.stopButton.disabled = true;
        }
    }
    
    reset() {
        clearInterval(this.timerInterval);
        this.isRunning = false;
        this.elapsedTime = 0;
        this.updateDisplay();
        
        // Update button states
        this.startButton.disabled = false;
        this.stopButton.disabled = true;
    }
    
    updateTime() {
        this.elapsedTime = Date.now() - this.startTime;
        this.updateDisplay();
    }
    
    updateDisplay() {
        const totalMilliseconds = this.elapsedTime;
        const totalSeconds = Math.floor(totalMilliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((totalMilliseconds % 1000) / 10);
        
        const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;
        this.timeDisplay.textContent = formattedTime;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new Stopwatch();
});
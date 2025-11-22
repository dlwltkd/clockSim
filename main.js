import './style.css'

class TimeLapseClock {
    constructor() {
        this.clockEl = document.getElementById('clock');
        this.titleEl = document.getElementById('clock-title');
        this.speedInput = document.getElementById('speed-input');
        this.timeInput = document.getElementById('time-input');
        this.resetBtn = document.getElementById('reset-btn');
        this.togglePauseBtn = document.getElementById('toggle-pause-btn');

        this.speedMultiplier = 1.0;
        this.currentTime = new Date();
        this.lastFrameTime = performance.now();
        this.isPaused = false;

        this.init();
    }

    init() {
        this.loadSettings();
        this.addEventListeners();
        this.updateTimeInputDisplay();
        requestAnimationFrame(this.update.bind(this));
    }

    loadSettings() {
        const savedTitle = localStorage.getItem('clockTitle');
        if (savedTitle) {
            this.titleEl.textContent = savedTitle;
        }
    }

    addEventListeners() {
        this.speedInput.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            if (!isNaN(val) && val >= 0) {
                this.speedMultiplier = val;
            }
        });

        this.timeInput.addEventListener('input', (e) => {
            const val = e.target.value;
            if (val) {
                this.currentTime = new Date(val);
            }
        });

        this.resetBtn.addEventListener('click', () => {
            this.currentTime = new Date();
            this.speedMultiplier = 1.0;
            this.speedInput.value = 1;
            this.isPaused = false;
            this.togglePauseBtn.textContent = "Pause";
            this.updateTimeInputDisplay();
        });

        this.togglePauseBtn.addEventListener('click', () => {
            this.isPaused = !this.isPaused;
            this.togglePauseBtn.textContent = this.isPaused ? "Resume" : "Pause";
        });

        this.titleEl.addEventListener('input', () => {
            localStorage.setItem('clockTitle', this.titleEl.textContent);
        });
    }

    updateTimeInputDisplay() {
        // Format date for datetime-local input: YYYY-MM-DDTHH:mm
        const now = this.currentTime;
        const year = now.getFullYear();
        const month = (now.getMonth() + 1).toString().padStart(2, '0');
        const day = now.getDate().toString().padStart(2, '0');
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');

        this.timeInput.value = `${year}-${month}-${day}T${hours}:${minutes}`;
    }

    update(now) {
        const dt = now - this.lastFrameTime;
        this.lastFrameTime = now;

        if (!this.isPaused) {
            // dt is in ms. 
            // If speed is 1, we add dt to currentTime.
            // If speed is 2, we add 2 * dt.
            const timeToAdd = dt * this.speedMultiplier;
            this.currentTime = new Date(this.currentTime.getTime() + timeToAdd);
        }

        this.render();
        requestAnimationFrame(this.update.bind(this));
    }

    render() {
        const h = this.currentTime.getHours().toString().padStart(2, '0');
        const m = this.currentTime.getMinutes().toString().padStart(2, '0');
        const s = this.currentTime.getSeconds().toString().padStart(2, '0');

        this.clockEl.textContent = `${h}:${m}:${s}`;
    }
}

new TimeLapseClock();

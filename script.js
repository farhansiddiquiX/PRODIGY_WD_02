let startTime;
let elapsed = 0;
let running = false;
let rafId;
let lapCounter = 1;
let startBtn = document.getElementById('start');
let pauseBtn = document.getElementById('pause');
let resetBtn = document.getElementById('reset');
let lapBtn = document.getElementById('lap');
let lapTxt = document.getElementById('lap-text');

function start() {
    startBtn.classList.add('hide');
    pauseBtn.classList.remove('hide');
    resetBtn.disabled = true;
    lapBtn.disabled = false;
    if (!running) {
        running = true;
        startTime = performance.now() - elapsed;
        update();
    }
}

function pause() {
    lapBtn.disabled = true;
    resetBtn.disabled = false;
    pauseBtn.classList.add('hide');
    startBtn.classList.remove('hide');
    running = false;
    cancelAnimationFrame(rafId);
}

function reset() {
    pauseBtn.classList.add('hide');
    startBtn.classList.remove('hide');
    running = false;
    cancelAnimationFrame(rafId);
    elapsed = 0;
    lapCounter = 1;
    document.getElementById("laps").innerHTML = "";
    displayTime(0);
}

function lap() {
    lapTxt.classList.add('hide');
    if (running) {
        const lapTime = document.getElementById("timer").textContent;
        const li = document.createElement("li");
        li.textContent = `Lap ${lapCounter}: ${lapTime}`;
        document.getElementById("laps").appendChild(li);
        lapCounter++;
    }
}

function update() {
    if (running) {
        elapsed = performance.now() - startTime;
        displayTime(elapsed);
        rafId = requestAnimationFrame(update);
    }
}

function displayTime(ms) {
    let totalSeconds = Math.floor(ms / 1000);
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    let milliseconds = Math.floor(ms % 1000);

    document.getElementById("timer").innerHTML =
        `${pad(minutes)}:${pad(seconds)}.${Math.floor(milliseconds / 100)}<span>${padMs(milliseconds).substring(1)}</span>`;
}

function pad(num) {
    return num.toString().padStart(2, '0');
}

function padMs(num) {
    return num.toString().padStart(3, '0');
}

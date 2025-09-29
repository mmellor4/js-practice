<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>15 Min Timer</title>
    </head>
    <body>
        <div id="timerDisplay">15:00</div>
        <button id="startButton">Start</button>
        <button id="stopButton">Stop</button>
        <button id="resetButton">Reset</button>
    <script>

        let timeLeft = 15 * 60;
        let timerInterval = null;

        const timerDisplay = document.getElementById('timerDisplay');
        const startButton = document.getElementById('startButton');
        const stopButton = document.getElementById('stopButton');
        const resetButton = document.getElementById('resetButton');

        function displayTime() {
            const mins = Math.floor(timeLeft / 60);
            const secs = timeLeft % 60;
            timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }

        startButton.addEventListener('click', () => {
            if (timerInterval === null) {
                timerInterval = setInterval(() => {
                    if (timeLeft > 0) {
                        timeLeft--;
                        displayTime();
                    } else {
                        clearInterval(timerInterval);
                        timerInterval = null;
                        alert("Time's up!");
                    }
                }, 1000);
            }
        });

        stopButton.addEventListener('click', () => {
            clearInterval(timerInterval);
            timerInterval = null;
        });

        resetButton.addEventListener('click', () => {
            clearInterval(timerInterval);
            timerInterval = null;
            timeLeft = 15 * 60;
            displayTime();
        });

    </script>

</body>
</html>

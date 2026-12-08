
let score = 0;
let PointsPerClick = 1;


const scoreText =
    document.getElementById("marsPoints");
const clickTarget =
    document.getElementById("clickerButton");
const PointsPerClickText =
    document.getElementById("pointsPerClick");
const messagebox =
    document.getElementById("messagebox");


function updateDisplay() {
    scoreText.textContent = `${score}`;
        PointsPerClickText.textContent = `${PointsPerClick}`;
}

function handleClick() {
    score += PointsPerClick;
    messagebox.textContent = `+${PointsPerClick} points!`;{
        setTimeout(() => {
            messagebox.textContent = "";
        }, 600);
    }
    updateDisplay();
}

clickTarget.addEventListener("click", handleClick);

updateDisplay();

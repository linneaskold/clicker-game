
let score = 0;
let PointsPerClick = 1;


const scoreText =
    document.getElementById("score");
const clickTarget =
    document.getElementById("clickerButton");
const PointsPerClickText =
    document.getElementById("pointsPerClick");


function updateDisplay() {
    scoreText.textContent = `Score: ${score}`;

    PointsPerClickText.textContent = `PointsPerClick: ${PointsPerClick}`;
}

function handleClick() {
    score += PointsPerClick;
    updateDisplay();
}

clickTarget.addEventListener("click", handleClick);

updateDisplay();

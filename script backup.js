
let score = 0;
let PointsPerClick = 1;

//nya let
let upgradeCostOxygen = 10;
let upgradeLevelOxygen = 0;

let upgradeCostTemp = 50;
let upgradeLevelTemp = 0

let upgradeCostWater = 100;
let upgradeLevelWater = 0

let upgradeCostTree = 500;
let upgradeLevelTree = 0

let upgradeCostCity = 2000;
let upgradeLevelCity = 0


const scoreText =
    document.getElementById("marsPoints");
const clickTarget =
    document.getElementById("clickerButton");
const PointsPerClickText =
    document.getElementById("pointsPerClick");
const messagebox =
    document.getElementById("messagebox");



    //nytt för oxygen
const buyUpgrade =
    document.getElementById("oxygenUpgrade");
const upgradecost =
    document.getElementById("oxygenCost");

    //för temperatur
const buyUpgrade2 =
    document.getElementById("tempUpgrade");
const upgradecost2 =
    document.getElementById("tempCost");


    //för vatten
const buyUpgrade3 =
    document.getElementById("waterUpgrade");
const upgradecost3 =
    document.getElementById("waterCost");

//för träd
const buyUpgrade4 =
    document.getElementById("treeUpgrade");
const upgradecost4 =
    document.getElementById("treeCost");

//för städer
const buyUpgrade5 =
    document.getElementById("cityUpgrade");
const upgradecost5 =
    document.getElementById("cityCost");





function updateDisplay() {
    scoreText.textContent = `${score}`;
        PointsPerClickText.textContent = `${PointsPerClick}`;
    
//gör dem disabled
    clickTarget.scoreText = `${score}`;
        document.getElementById("marsPoints").textContent = `${score}`;

    upgradeCostOxygen.scoreText = `${upgradeCostOxygen}`;
        document.getElementById("oxygenCost").textContent = `${upgradeCostOxygen}`;
    if (score >= upgradeCostOxygen) {
        buyUpgrade.disabled = false;
    }else{
        buyUpgrade.disabled = true;
    }

    //temperatur gör den grå och gör den disable
    upgradeCostTemp.scoreText = `${upgradeCostTemp}`;
        document.getElementById("tempCost").textContent = `${upgradeCostTemp}`;
    if (score >= upgradeCostTemp) {
        buyUpgrade2.disabled = false;
    }else{
        buyUpgrade2.disabled = true;
    }


    //gör water upgrade grå och disable
    upgradeCostWater.scoreText = `${upgradeCostWater}`;
        document.getElementById("waterCost").textContent = `${upgradeCostWater}`;
    if (score >= upgradeCostWater) {
        buyUpgrade3.disabled = false;
    }else{
        buyUpgrade3.disabled = true;
    }

    //gör tree grå och disabled
    upgradeCostTree.scoreText = `${upgradeCostTree}`;
        document.getElementById("treeCost").textContent = `${upgradeCostTree}`;
    if (score >= upgradeCostTree) {
        buyUpgrade4.disabled = false;
    }else{
        buyUpgrade4.disabled = true;
    }

    //gör tree grå och disabled
    upgradeCostCity.scoreText = `${upgradeCostCity}`;
        document.getElementById("cityCost").textContent = `${upgradeCostCity}`;
    if (score >= upgradeCostCity) {
        buyUpgrade5.disabled = false;
    }else{
        buyUpgrade5.disabled = true;
    }

}

//gör så att man kan köpa uppgrades
function buyOxygenUpgrade() {
    if (score >= upgradeCostOxygen) {
        score -= upgradeCostOxygen;
        upgradeLevelOxygen += 1;
        PointsPerClick += 1;
        upgradeCostOxygen = Math.floor(upgradeCostOxygen * 1.5);
        updateDisplay();
    } else {
        messagebox.textContent = "Not enough points!";
        setTimeout(() => {
            messagebox.textContent = "";
        }, 600);
    }
}

function buyTempUpgrade() {
    if (score >= upgradeCostTemp) {
        score -= upgradeCostTemp;
        upgradeLevelTemp += 1;
        PointsPerClick += 5;
        upgradeCostTemp = Math.floor(upgradeCostTemp * 1.5);
        updateDisplay();
    } else {
        messagebox.textContent = "Not enough points!";
        setTimeout(() => {
            messagebox.textContent = "";
        }, 600);
    }
}

function buyWaterUpgrade() {
    if (score >= upgradeCostWater) {
        score -= upgradeCostWater;
        upgradeLevelWater += 1;
        PointsPerClick += 10;
        upgradeCostWater = Math.floor(upgradeCostWater * 1.5);
        updateDisplay();
    } else {
        messagebox.textContent = "Not enough points!";
        setTimeout(() => {
            messagebox.textContent = "";
        }, 600);
    }
}

function buyTreeUpgrade() {
    if (score >= upgradeCostTree) {
        score -= upgradeCostTree;
        upgradeLevelTree += 1;
        PointsPerClick += 50;
        upgradeCostTree = Math.floor(upgradeCostTree * 1.5);
        updateDisplay();
    } else {
        messagebox.textContent = "Not enough points!";
        setTimeout(() => {
            messagebox.textContent = "";
        }, 600);
    }
}

function buyCityUpgrade() {
    if (score >= upgradeCostCity) {
        score -= upgradeCostCity;
        upgradeLevelCity += 1;
        PointsPerClick += 100;
        upgradeCostCity = Math.floor(upgradeCostCity * 1.5);
        updateDisplay();
    } else {
        messagebox.textContent = "Not enough points!";
        setTimeout(() => {
            messagebox.textContent = "";
        }, 600);
    }
}

clickTarget.addEventListener("click", handleClick);
buyUpgrade.addEventListener("click", buyOxygenUpgrade);
buyUpgrade2.addEventListener("click", buyTempUpgrade);
buyUpgrade3.addEventListener("click", buyWaterUpgrade);
buyUpgrade4.addEventListener("click", buyTreeUpgrade);
buyUpgrade5.addEventListener("click", buyCityUpgrade);

updateDisplay();
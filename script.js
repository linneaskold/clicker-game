
let score = 0;
let PointsPerClick = 1;

//nytt
let upgradeCost = 10;
let upgradelevel = 0;

let upgradeCost2 = 50;
let upgradelevel2 = 0

let upgradeCost3 = 100;
let upgradelevel3 = 0

let upgradeCost4 = 500;
let upgradelevel4 = 0

let upgradeCost5 = 2000;
let upgradelevel5 = 0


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
    
//nytt
    clickTarget.scoreText = `${score}`;
        document.getElementById("marsPoints").textContent = `${score}`;

    upgradecost.scoreText = `${upgradeCost}`;
        document.getElementById("oxygenCost").textContent = `${upgradeCost}`;
    if (score >= upgradeCost) {
        buyUpgrade.disabled = false;
    }else{
        buyUpgrade.disabled = true;
    }

    //temperatur gör den grå och gör den disable
    upgradeCost2.scoreText = `${upgradeCost2}`;
        document.getElementById("tempCost").textContent = `${upgradeCost2}`;
    if (score >= upgradeCost2) {
        buyUpgrade2.disabled = false;
    }else{
        buyUpgrade2.disabled = true;
    }


    //gör water upgrade grå och disable
    upgradeCost3.scoreText = `${upgradeCost3}`;
        document.getElementById("waterCost").textContent = `${upgradeCost3}`;
    if (score >= upgradeCost3) {
        buyUpgrade3.disabled = false;
    }else{
        buyUpgrade3.disabled = true;
    }

    //gör tree grå och disabled
    upgradeCost4.scoreText = `${upgradeCost4}`;
        document.getElementById("treeCost").textContent = `${upgradeCost4}`;
    if (score >= upgradeCost4) {
        buyUpgrade4.disabled = false;
    }else{
        buyUpgrade4.disabled = true;
    }

    //gör tree grå och disabled
    upgradeCost5.scoreText = `${upgradeCost5}`;
        document.getElementById("cityCost").textContent = `${upgradeCost5}`;
    if (score >= upgradeCost5) {
        buyUpgrade5.disabled = false;
    }else{
        buyUpgrade5.disabled = true;
    }

}

//gör så att man kan köpa uppgrades
function BuyUpgrade(){

    if (score >= upgradeCost) {
        score -= upgradeCost;
        upgradelevel +=1;
        PointsPerClick += 1;
        upgradeCost = Math.floor(upgradeCost * 1.5);
        updateDisplay();
    }else{
        messagebox.textContent = "Not enough points!";

    }

    if (score >= upgradeCost2) {
        score -= upgradeCost2;
        upgradelevel2 +=1;
        PointsPerClick += 5;
        upgradeCost2 = Math.floor(upgradeCost2 * 1.5);
        updateDisplay();
    }else{
        messagebox.textContent = "Not enough points!";
    }

    if (score >= upgradeCost3) {
        score -= upgradeCost3;
        upgradelevel3 +=1;
        PointsPerClick += 10;
        upgradeCost3 = Math.floor(upgradeCost3 * 1.5);
        updateDisplay();
    }else{
        messagebox.textContent = "Not enough points!";
    }

    if (score >= upgradeCost4) {
        score -= upgradeCost4;
        upgradelevel4 +=1;
        PointsPerClick += 50;
        upgradeCost4 = Math.floor(upgradeCost4 * 1.5);
        updateDisplay();
    }else{
        messagebox.textContent = "Not enough points!";
    }

    if (score >= upgradeCost5) {
        score -= upgradeCost5;
        upgradelevel5 +=1;
        PointsPerClick += 100;
        upgradeCost5 = Math.floor(upgradeCost5 * 1.5);
        updateDisplay();
    }else{
        messagebox.textContent = "Not enough points!";
    }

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
buyUpgrade.addEventListener("click", BuyUpgrade);
buyUpgrade2.addEventListener("click", BuyUpgrade);
buyUpgrade3.addEventListener("click", BuyUpgrade);
buyUpgrade4.addEventListener("click", BuyUpgrade);
buyUpgrade5.addEventListener("click", BuyUpgrade);


updateDisplay();

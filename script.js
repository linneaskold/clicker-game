//Problem i koden
// Koden fungerar inte som den ska när man ska köpa poäng eftersom man får inte så många points per click som man köper utan får antingen bara 1 eller något random tal som jag inte ser ett mönster på
//När man köper poäng på till exempel Tempreture så får man något random amount of point per click men den går inte alltid upp i priset med 1.5, utan priset går up på den första upgraderingen, oxygen istället

//let låter en ändra datan och här är let för score, pointsPerClick och upgraderingars costnader och levlar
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


//Dessa i const hämtar html-element från min html-kod och spara det i en variabel
const scoreText =
    document.getElementById("marsPoints");
const clickTarget =
    document.getElementById("clickerButton");
const PointsPerClickText =
    document.getElementById("pointsPerClick");
const messagebox =
    document.getElementById("messagebox");



    //För oxygen
const buyUpgrade =
    document.getElementById("oxygenUpgrade");
const upgradecost =
    document.getElementById("oxygenCost");

    //För temperatur
const buyUpgrade2 =
    document.getElementById("tempUpgrade");
const upgradecost2 =
    document.getElementById("tempCost");


    //För vatten
const buyUpgrade3 =
    document.getElementById("waterUpgrade");
const upgradecost3 =
    document.getElementById("waterCost");

//För träd
const buyUpgrade4 =
    document.getElementById("treeUpgrade");
const upgradecost4 =
    document.getElementById("treeCost");

//För städer
const buyUpgrade5 =
    document.getElementById("cityUpgrade");
const upgradecost5 =
    document.getElementById("cityCost");




//Denhär funktionen updaterar sidan när något nytt händer
function updateDisplay() {

    //
    scoreText.textContent = `${score}`;
        PointsPerClickText.textContent = `${PointsPerClick}`;
    
//
    clickTarget.scoreText = `${score}`;
        document.getElementById("marsPoints").textContent = `${score}`;


//Koden under gör upgraderingsknapparna disabled om man inte har råd med dem.
    upgradeCostOxygen.scoreText = `${upgradeCostOxygen}`;
        document.getElementById("oxygenCost").textContent = `${upgradeCostOxygen}`;
    if (score >= upgradeCostOxygen) {
        buyUpgrade.disabled = false;
    }else{
        buyUpgrade.disabled = true;
    }

    //Gör den grå och disabled
    upgradeCostTemp.scoreText = `${upgradeCostTemp}`;
        document.getElementById("tempCost").textContent = `${upgradeCostTemp}`;
    if (score >= upgradeCostTemp) {
        buyUpgrade2.disabled = false;
    }else{
        buyUpgrade2.disabled = true;
    }


    //Gör water upgrade grå och disable
    upgradeCostWater.scoreText = `${upgradeCostWater}`;
        document.getElementById("waterCost").textContent = `${upgradeCostWater}`;
    if (score >= upgradeCostWater) {
        buyUpgrade3.disabled = false;
    }else{
        buyUpgrade3.disabled = true;
    }

    //Gör tree grå och disabled
    upgradeCostTree.scoreText = `${upgradeCostTree}`;
        document.getElementById("treeCost").textContent = `${upgradeCostTree}`;
    if (score >= upgradeCostTree) {
        buyUpgrade4.disabled = false;
    }else{
        buyUpgrade4.disabled = true;
    }

    //gör City grå och disabled
    upgradeCostCity.scoreText = `${upgradeCostCity}`;
        document.getElementById("cityCost").textContent = `${upgradeCostCity}`;
    if (score >= upgradeCostCity) {
        buyUpgrade5.disabled = false;
    }else{
        buyUpgrade5.disabled = true;
    }

}

//Denhär funktionen ska göra så att man kan köpa upgrades men den fungerar inte som den ska.
function BuyUpgrade(){

    //Denhär ska göra så ifall man har tillräckligt med poäng så ska den ta minus kostanden och öka upgradelevel med 1  och öka points per click med 1 och sedan multiplicera kostnaden med 1,5 om den fungerade som den ska
    //Om man inte kan köpa en upgrade så ska den säga "not enough points"
    if (score >= upgradeCostOxygen) {
        score -= upgradeCostOxygen;
        upgradeLevelOxygen +=1;
        PointsPerClick += 1;
        upgradeCostOxygen = Math.floor(upgradeCostOxygen * 1.5);
        updateDisplay();
    }else{
        messagebox.textContent = "Not enough points!";
    }

    if (score >= upgradeCostTemp) {
        score -= upgradeCostTemp;
        upgradeLevelTemp +=1;
        PointsPerClick += 5;
        upgradeCostTemp = Math.floor(upgradeCostTemp * 1.5);
        updateDisplay();
    }else{
        messagebox.textContent = "Not enough points!";
    }

    if (score >= upgradeCostWater) {
        score -= upgradeCostWater;
        upgradeLevelWater +=1;
        PointsPerClick += 10;
        upgradeCostWater = Math.floor(upgradeCostWater * 1.5);
        updateDisplay();
    }else{
        messagebox.textContent = "Not enough points!";
    }

    if (score >= upgradeCostTree) {
        score -= upgradeCostTree;
        upgradeLevelTree +=1;
        PointsPerClick += 50;
        upgradeCostTree = Math.floor(upgradeCostTree * 1.5);
        updateDisplay();
    }else{
        messagebox.textContent = "Not enough points!";
    }

    if (score >= upgradeCostCity) {
        score -= upgradeCostCity;
        upgradeLevelCity +=1;
        PointsPerClick += 100;
        upgradeCostCity = Math.floor(upgradeCostCity * 1.5);
        updateDisplay();
    
    }else{
        messagebox.textContent = "Not enough points!";
    }
  
}


//Denhär hanterar ens click och plusar på score med pointsPerClick
//mesageboxen säger varje gång man clickar på mars hur många poäng man får
function handleClick() {
    score += PointsPerClick;
    messagebox.textContent = `+${PointsPerClick} points!`;{
        setTimeout(() => {
            messagebox.textContent = "";
        }, 600);
    }
    updateDisplay();
}


//Eventlistener väntar på att något ska hända, då när man clickar på mars eller när man ska köpa en upgradeing.
clickTarget.addEventListener("click", handleClick);
buyUpgrade.addEventListener("click", BuyUpgrade);
buyUpgrade2.addEventListener("click", BuyUpgrade);
buyUpgrade3.addEventListener("click", BuyUpgrade);
buyUpgrade4.addEventListener("click", BuyUpgrade);
buyUpgrade5.addEventListener("click", BuyUpgrade);


updateDisplay();
//denna updaterar displayen.

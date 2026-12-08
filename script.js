let playerName = prompt("What is your name?");

if (playerName === "" || playerName === null) {
    playerName = "Player";
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
document.getElementById("playerLabel").textContent = playerName;

// IF YOU WANT PLAYER NAME STYLED THEN CHANGE THIS 

let playerWins = 0;
let computerWins = 0;

// fucntion that plays the game 
function playRound(playerChoice) {

    document.body.classList.toggle("game-started");

    console.log("Player picked: " + playerChoice);
    // GET THE COMPUTERS CHOICE 
    
    // You multiply Math.random by the range that you want + makes random number chosen number
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0){
        computerChoice = "Beadbadoobee";
    } else if (randomNumber === 1) {
        computerChoice = "Clairo";
    } else {
        computerChoice = "Pink";
    }

    console.log("Computers choice: " + computerChoice);

    // SHOW CHOICES AS IMAGES ON SCREEN

    document.getElementById("playerImg").src = "images/" + playerChoice + ".png";
    document.getElementById("computerImg").src = "images/" + computerChoice + ".svg";
    // CHANGES








}





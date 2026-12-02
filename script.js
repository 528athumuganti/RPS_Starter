let playerName = prompt("What is your name?");

if (playerName === "" || playerName === null) {
    playerName = "Player";
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!"
document.getElementById("greeting").textContent = playerName

// IF YOU WANT PLAYER NAME STYLED THEN CHANGE THIS 


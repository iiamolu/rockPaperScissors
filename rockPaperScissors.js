function getComputerChoice() {
    let random = Math.floor(Math.random() * 3);
    console.log(random);

    if (random === 0) {
        console.log("rock");
    } else if (random === 1) {
        console.log("paper");
    } else if (random === 2) {
        console.log("scissors");
    }
}

function getHumanChoice() {
    let humanChoice = prompt("Enter rock, paper, or scissors: ");
    console.log(humanChoice);
}
function getComputerChoice() {
    let random = Math.floor(Math.random() * 3);
    let computerChoice = "";
    // console.log(random);

    if (random === 0) {
        computerChoice = "rock";
    } else if (random === 1) {
        computerChoice = "paper";
    } else if (random === 2) {
        computerChoice = "scissors"
    }

    return computerChoice;
}

function getHumanChoice() {
    let humanChoice = prompt("Enter rock, paper, or scissors: ");
    return humanChoice;
}



function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        console.log("The computer chose: " + computerChoice);

        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! Rock beats scissors.");
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            console.log("You lost. Scissors beat paper");
            computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            console.log("You lost. Rock beats scissors");
            computerScore++;
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            console.log("You lost. Paper beats rock.");
            computerScore++;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            console.log("You win! Paper beats rock");
            humanScore++;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            console.log("You win! Scissors beats paper");
            humanScore++;
        }
    }

    for (let i = 1; i <= 5; i++) {
        // Generate choices for each round
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
        console.log("User wins!");
    } else if (humanScore < computerScore) {
        console.log("Computer wins!");
    } else if (humanScore === computerScore) {
        console.log("It's a tie!");
    }
}

playGame();
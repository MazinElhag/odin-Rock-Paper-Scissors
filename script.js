let humanScore = 0;
let computerScore = 0;


function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3) + 1
    let result;
    switch(choice) {
        case 1:
            result = "rock"
            break;
        case 2:
            result = "paper"
            break;
        case 3:
            result = "scissors"
            break;
    }

    return result;
}

console.log(getComputerChoice())

function getHumanChoice() {
     let choice = parseInt(prompt("What's your choice(enter the choice number): \n1-rock \n2-paper \n3-scissors"))
     let result;
    
    switch(choice) {
        case 1:
            result = "rock"
            break;
        case 2:
            result = "paper"
            break;
        case 3:
            result = "scissors"
            break;
    }

    return result;
} 

console.log(getHumanChoice())

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        console.log("Tie! No one wins :(");
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("You lose! Paper beats Rock");
        computerScore++;
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You win! Paper beats Rock");
        humanScore++;
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lose! Rock beats Scissors");
        computerScore++;
    }
    else if (humanChoice === "rock" && computerChoice === "scissors" ) {
        console.log("You win! Rock beats Scissors");
        humanScore++;
    }
    else if (humanChoice === "paper" && computerChoice === "scissors" ) {
        console.log("You lose! Scissors beats Paper");
        computerScore++;
    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You win! Scissors beats Paper");
        humanScore++;
    }
}
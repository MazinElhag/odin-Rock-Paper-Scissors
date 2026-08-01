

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
    console.log(result);
    return result;
}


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
    console.log(result);
    return result;
} 



function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        console.log("Tie! No one wins :(");
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("You lose! Paper beats Rock");
        return false;
    }
    else if (humanChoice === "rock" && computerChoice === "scissors" ) {
        console.log("You win! Rock beats Scissors");
        return true;
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You win! Paper beats Rock");
        return true;
    }
    else if (humanChoice === "paper" && computerChoice === "scissors" ) {
        console.log("You lose! Scissors beats Paper");
        return false;
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lose! Rock beats Scissors");
        return false;
    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You win! Scissors beats Paper");
        return true;
    }
}

function playGame(rounds){
    
    let humanScore = 0;
    let computerScore = 0;

    for(let i = 0; i < rounds; i++){
        let computerChoice = getComputerChoice();
        let humanChoice = getHumanChoice();

        let score = playRound(humanChoice, computerChoice);
        if(score === true){
            humanScore++;
        }
        else if(score === false){
            computerScore++;
        }
    }

    if (humanScore > computerScore){
        console.log(`You Win The Game :) Good Job ${humanScore} - ${computerScore}`);
    }
    else if(humanScore < computerScore){
        console.log(`You Lost The Game :( Good Luck Next Time! ${humanScore} - ${computerScore}`);
    }
    else {
        console.log("Tie! No Wins The Game");
    }
}

playGame(3);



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

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        return "Tie! No one wins :(";
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore += 1;
        return "You lose! Paper beats Rock";
    }
    else if (humanChoice === "rock" && computerChoice === "scissors" ) {
        humanScore += 1;
        return "You win! Rock beats Scissors";
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore += 1;
        return "You win! Paper beats Rock";       
    }
    else if (humanChoice === "paper" && computerChoice === "scissors" ) {
        computerScore += 1;
        return "You lose! Scissors beats Paper";
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore += 1;
        return "You lose! Rock beats Scissors";
        
    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore += 1;
        return "You win! Scissors beats Paper";
    }
}

function scoreCounter(){
    if (humanScore < 5 && computerScore < 5){
        return `${humanScore} - ${computerScore}`;
    }
    else {
        if (humanScore > computerScore){
            return(`You Win The Game :) Good Job ${humanScore} - ${computerScore}`);
        }
        else if(humanScore < computerScore){
            return(`You Lost The Game :( Good Luck Next Time! ${humanScore} - ${computerScore}`);
        }
    }


}

/*function playGame(rounds){
    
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

    
    else {
        console.log("Tie! No Wins The Game");
    }
}*/

const rock = document.querySelector(".rock");
const paper = document.querySelector(".paper");
const scissors = document.querySelector(".scissors");

const results = document.querySelector(".result");
const score = document.querySelector(".score");

rock.addEventListener("click", () => {
        results.textContent = playRound("rock", getComputerChoice());
        score.textContent = scoreCounter();
    }
)

paper.addEventListener("click", () => {
        results.textContent = playRound("paper", getComputerChoice());
        score.textContent = scoreCounter();
    }
)

scissors.addEventListener("click", () => {
        results.textContent = playRound("scissors", getComputerChoice());
        score.textContent = scoreCounter();
    }
)


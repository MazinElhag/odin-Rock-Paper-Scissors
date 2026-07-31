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
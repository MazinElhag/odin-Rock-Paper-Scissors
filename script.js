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
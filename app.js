let userScore = 0;
let computerScore = 0;

let choices = document.querySelectorAll(".choice");
let userScoreMsg = document.querySelector("#userScore");
let comScoreMsg = document.querySelector("#computerScore");

const showWinner = (userWin) => {
    if(userWin){
        console.log("you Win");
        userScore++;
    }else{
        console.log("computer win");
        computerScore++;
    }
    userScoreMsg.innerText = `You: ${userScore}`;
    comScoreMsg.innerText = `Computer: ${computerScore}`;
}

const playGame = (userChoice) => {
    console.log("user: ", userChoice);
    const comChoice = randomChoice();
    console.log("Computer: ", comChoice);

    if(userChoice === comChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = comChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            userWin = comChoice === "scissors" ? false : true;
        }else{
            userWin = comChoice === "rock" ? false : true;
        }
        showWinner(userWin);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

let drawGame = () => {
    console.log("draw Game");
}

let randomChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndx = (Math.floor(Math.random()*3));
    
    return options[randomIndx];
}


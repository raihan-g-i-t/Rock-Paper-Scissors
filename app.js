let userScore = 0;
let computerScore = 0;
let drawCount = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userScoreMsg = document.querySelector("#userScore");
let comScoreMsg = document.querySelector("#computerScore");
let drawScoreMsg = document.querySelector("#drawScore");

const showWinner = (userWin, userChoice, comChoice) => {
    if(userWin === true){
        userScore++;
        msg.innerText = `You Win! You choose ${userChoice}, Computer choose ${comChoice}`;
        msg.style.backgroundColor = "green";
    }else if(userWin === false){
        computerScore++;
        msg.innerText = `Computer Win, Computer choose ${comChoice}, You choose ${userChoice}`;
        msg.style.backgroundColor = "red";
    }else{
        drawCount++;
        msg.innerText = `Draw Game! Both choose ${userChoice}`;
        msg.style.backgroundColor = "blue";
    }

    userScoreMsg.innerText = `You: ${userScore}`;
    comScoreMsg.innerText = `Computer: ${computerScore}`;
    drawScoreMsg.innerText = `Draw: ${drawCount}`;
}

const playGame = (userChoice) => {
    const comChoice = randomChoice();

    if(userChoice === comChoice){
        userWin = 0;
        showWinner(userWin, userChoice, comChoice);
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = comChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            userWin = comChoice === "scissors" ? false : true;
        }else{
            userWin = comChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, comChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

let randomChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndx = (Math.floor(Math.random()*3));
    
    return options[randomIndx];
}


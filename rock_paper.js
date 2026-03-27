// const choice = ["rock", "paper", "scissor"];

const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");
const resultDisplay = document.getElementById("result");
let p1="";
function play(player1choice) {

    // const computerch = choice[Math.floor(Math.random() * 3)];
    p1=player1choice;
    chgame();
}
let p2="";
function play1(player2choice){
   p2=player2choice;
   chgame();
}
function chgame()
{
    if(p1&&p2)
    {
        game(p1,p2);
    }
}
function game(p1,p2){

    let resultText = "";

    if (p1 === p2) {
        resultText = "It's a tie!";
    } else {
        switch (p1) {
            case "rock":
                resultText = (p2 === "scissor") ? "player1 win!" : "player2 win!";
                break;

            case "paper":
                resultText = (p2 === "rock") ? "player1 win!" : "player2 win!";
                break;

            case "scissor":
                resultText = (p2 === "paper") ? "player1 win!" : "player2 win!";
                break;
        }
    }
     player1.textContent = `Player1: ${p1}`;
    player2.textContent = `player2: ${p2}`;
    resultDisplay.textContent = resultText;
    resultDisplay.classList.remove("green", "red");

    // apply color
    if (resultText === "You win!") {
        resultDisplay.classList.add("green");
    } else if (resultText === "You lost!") {
        resultDisplay.classList.add("red");
    }
    p1="";
    p2="";
}
    

    // correct template strings
   

    // reset classes
    

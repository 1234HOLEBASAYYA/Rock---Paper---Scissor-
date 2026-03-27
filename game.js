const choice=["rock","paper","scissor"];
const player=document.getElementById("player");
const computer=document.getElementById("computer");
let result=document.getElementById("result");

function play(players)
{
  
    const computerch = choice[Math.floor(Math.random() * 3)];
      let resultdis="";
  if(computerch===players)
  {
    resultdis="Its a Tie";

  }
  else{

    switch(players)
    {
        case "rock":
            resultdis=(computerch=="scissor")?"You win!":"You Lost";
            break;
        case "paper":
            resultdis=(computerch=="rock")?"You win!":"You Lost";
            break;
        case "scissor":
            resultdis=(computerch=="paper")?"You win!":"You Lost";
            break;    

    }
  }
   player.textContent=`player:${players}`;
   computer.textContent=`computer:${computerch}`;
   
   result.textContent=`${resultdis}`;
//    resultDisplay.classList.remove("green", "red");
result.classList.remove("green", "red");
   if(resultdis==="You win!")
   {
    result.classList.add("green");
   }
   else if(resultdis==="You Lost"){
    result.classList.add("red");
   }

}

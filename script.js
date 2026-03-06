console.log("bomba")

function getComputerChoice(){
let choice=Math.floor(Math.random()*100)+1;
console.log(choice)
if(choice<=33){
    return "Rock";
}else if(choice<=66){
    return "Paper"
}else{
    return "Scissor"
}
}

function getHumanChoice(){
let choice=window.prompt("What will it be, rock paper or scissor?");
choice=choice.toLowerCase();
return choice.charAt(0).toUpperCase() + choice.slice(1);
}

let computerChoice=getComputerChoice()
let humanChoice=getHumanChoice();
console.log(computerChoice);
console.log(humanChoice);
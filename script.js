function getComputerChoice(){
let choice=Math.floor(Math.random()*100)+1;
console.log(choice);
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

function playRound(computer,human){
if(computer==human){
    return 0;
}else if(human=="Rock" && computer=="Scissor" || human=="Scissor" && computer=="Paper" || human=="Paper" && computer=="Rock"){
    return 2;
}else{
    return 1;
}
}

function playGame(result){
if(result==2){
    return 2;
}else if(result==1){
    return 1;
}else{
    return 0;
}
}

let computerChoice=getComputerChoice();
let humanChoice=getHumanChoice();
let humanScore=0;
let computerScore=0;


while(1){
if(playGame(playRound(computerChoice,humanChoice))==2){
    console.log("You win. " +humanChoice+ " beats " + computerChoice);
    humanScore++;
}else if(playGame(playRound(computerChoice,humanChoice))==1){
    console.log("You lose. "+computerChoice+ " beats " + humanChoice)
    computerScore++;
}else{
    console.log("It's a draw")
}
if(humanScore==5){
console.log("Human won. GOOD JOB!")
break;
}else if(computerScore==5){
console.log("Clanker won. Damn...")
break;
}
console.log(computerChoice);
console.log(humanChoice);
console.log("player score:", humanScore);
console.log("computer score:", computerScore);
computerChoice=getComputerChoice();
humanChoice=getHumanChoice();
}

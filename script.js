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

let computerChoice=getComputerChoice()
console.log(computerChoice);
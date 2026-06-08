
let humanScore=0;
    let computerScore=0;
     let tresult=document.querySelector(".wr"); 
     let i=1;

function getComputerChoice() {
    let r = Math.floor(Math.random() * 3);

    if (r === 0) {
        return "rock";
    } else if (r === 1) {
        return "paper";
    } else {
        return "scissor";
    }
}

function playRound(getHumanChoice){
    console.log(humanScore);
    console.log(computerScore);

     if(humanScore==5 || computerScore==5){
    if(humanScore > computerScore){
       
        tresult.textContent="You Win!";
   
}else  if(computerScore > humanScore){
    
    tresult.textContent="Computer Win!";
}else{
    
    tresult.textContent="Tie Up!";
}
tresult.stopPropagation();

}
    

        let computerChoice=getComputerChoice();
        let humanChoice=getHumanChoice.toLowerCase();
      

        if(humanScore <=5 || computerScore<=5){
    
    if(humanChoice=="rock" && computerChoice=="rock"){
       
        tresult.textContent=`Tie Up! ${i} round`;

    }else if(humanChoice=="scissor" && computerChoice=="scissor"){
       
        tresult.textContent=`Tie Up! ${i} round`;

    }else if(humanChoice=="paper" && computerChoice=="paper"){
      
        tresult.textContent=`Tie Up! ${i} round`;
    }


    if(humanChoice=="rock" && computerChoice=="scissor"){
        ++humanScore;
        para1.textContent=`${humanScore}`;
        
        tresult.textContent=`You Win! ${i} Where ${humanChoice} beats ${computerChoice}`;


    }else if(humanChoice=="scissor" && computerChoice=="rock"){
        ++computerScore;
        para2.textContent=`${computerScore}`;
      
        tresult.textContent=`Computer Win! ${i} Where ${computerChoice} beats ${humanChoice}`;

    }else if(humanChoice=="paper" && computerChoice=="rock"){
        ++humanScore;
        para1.textContent=`${humanScore}`;
        
         tresult.textContent=`You Win! ${i} Where ${humanChoice} beats ${computerChoice}`;

    }else if(humanChoice=="rock" && computerChoice=="paper"){
        ++computerScore;
        para2.textContent=`${computerScore}`;
        
        tresult.textContent=`Computer Win! ${i} Where ${computerChoice} beats ${humanChoice}`;


    }else if(humanChoice=="scissor" && computerChoice=="paper"){
        ++humanScore;
        para1.textContent=`${humanScore}`;
        
         tresult.textContent=`You Win! ${i} Where ${humanChoice} beats ${computerChoice}`;

    }else if(humanChoice=="paper" && computerChoice=="scissor"){
        ++computerScore;
        para2.textContent=`${computerScore}`;
       
        tresult.textContent=`Computer Win! ${i} Where ${computerChoice} beats ${humanChoice}`;

    }
    ++i;
        }

       
}

   const rock=document.querySelector(".rock");
   const paper=document.querySelector(".paper");
   const scissor=document.querySelector(".scissor");

rock.addEventListener("click", () => {
    playRound("rock");
});

paper.addEventListener("click", () => {
    playRound("paper");
});

scissor.addEventListener("click", () => {
    playRound("scissor");
});


const result=document.querySelector(".result");

const div1=document.createElement("div");
div1.textContent="Human Score:";
result.appendChild(div1);

const div2=document.createElement("div");
div2.textContent="Computer Score:";
result.appendChild(div2);

const para1=document.createElement("p");
para1.textContent="";
div1.appendChild(para1);
const para2=document.createElement("p");
para2.textContent="";
div2.appendChild(para2);

div1.classList.add("cod1");
div2.classList.add("cod2");


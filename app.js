let gameSeq=[];
let userSeq=[];
let started=false;
let level=0;

let btns=["yellow","red","purple","green"];

let h2=document.querySelector("h2");


document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game is started");
        started=true;

        levelUp();

    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}





function levelUp(){

    userSeq=[];

    level++;
    h2.innerText=`level ${level}`;

    let randomIdx=Math.floor(Math.random()*3);
    let randomColor=btns[randomIdx];
    let randBtns=document.querySelector(`.${randomColor}`);
   gameSeq.push(randomColor);
   console.log(gameSeq)
    gameFlash(randBtns);


}
function checkAns(Idx){
    // console.log("current level :",level);
   
    if(userSeq[Idx]==gameSeq[Idx]){
       if(userSeq.length==gameSeq.length){
         setTimeout(levelUp,1000);
       }
    }else{
        h2.innerHTML=`Game Over!! Your Score was <b>${level}</b>.<br>Press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor="white";
        },150);
        reSet();
    }

}


function btnPress(){
    // console.log(this);
    let btn=this;
    userflash(btn);


    userColor=btn. getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}


let allBtns=document.querySelectorAll(".btn");


for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}


function reSet(){
    started = false;
    gameSeq=[];
    userSeq=[];
    level=0;

}
let gameSequence = [];
let userSequence = [];

let btns= ["red", "yellow", "green", "purple"];

let started = false ;
let level = 0;

let h2= document.querySelector("h2");
document.addEventListener("keypress" , function (){
    if (started == false) {
        console.log("game is started");
        started = true;
    }   
    levelUp();
});
 
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    },500);
}
function userFlash(btn){
    btn.classList.add("user_flash");
    setTimeout(function () {
        btn.classList.remove("user_flash");
    },500);
}

function levelUp() {
    level++;
    h2.innerText = `Level ${level}`;
    
    let randomIdx = Math.floor(Math.random()*3);
    let randomColor = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomColor}`);
    gameSequence.push(randomColor);  
    console.log(gameSequence)  ;

    // console.log(randomBtn);
    // console.log(randomIdx);
    // console.log(randomColor);
    gameFlash(randomBtn);
}

function check(){
    // console.log(`level${level}`)
    let idx = level-1;
    if ( gameSequence[idx]== userSequence[idx]){
        if ( userSequence.length == gameSequence.length){
            levelUp();
        }
    }else {
        h2.innerText= `game over!! press any key to start `;
    }
}
function btnPress(){
   let btn = this;
    userFlash(btn);

    userColor= btn.getAttribute("id")
    console.log(userColor);
    userSequence.push(userColor);
    check();
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}
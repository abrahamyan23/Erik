let score = 0;

let box = document.getElementById("box");
let scoreText = document.getElementById("score");
let resetBtn = document.getElementById("reset");

let colers = ['red',  'blue',  'green',  'red',  'purple',  'grey', 'orange']

box.conlick = function n (){
    score++;
    scoreText.innerText = score;

    let randomColer = colers[Math.floor(Math.random() * colers.length)];
    box.style.background = randomColer;

    let x = Math.floor(Math.random() * 240);
    let y = Math.floor(Math.random() * 240);
 
box.style.left = x + "px";
box.style.top = y + "px";
}

resetBtn.onclick = function(){
    score = 0;
    scoreText.innerText = score;

    box.style.left = "10px";
     box.style.top = "10px";
    box.style.background = "red"
}






















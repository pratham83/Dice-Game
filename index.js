var randNum = Math.floor(Math.random()*6)+1;
var imgNumber = "dice"+randNum;
document.querySelector(".img1").setAttribute("src","./images/" + imgNumber + ".png");

var randNum2 = Math.floor(Math.random()*6)+1;
var imgNumber2 = "dice"+randNum2;
document.querySelector(".img2").setAttribute("src","./images/" + imgNumber2 + ".png");

winner = document.querySelector("h1");
if (randNum2 > randNum){

    winner.textContent = "Player 2 Wins 🚩";
}else if(randNum2< randNum){

    winner.textContent = "🚩 Player 1 Wins";
}else{

    winner.textContent = "🚩 It's a Tie refresh again 🚩";
}

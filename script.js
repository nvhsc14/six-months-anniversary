var text = "From friends… to something more beautiful. These 6 months with you have been the happiest time of my life ❤️";
var i = 0;

function typing(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);
i++;
setTimeout(typing,50);

}

}

typing();

function showLove(){

document.getElementById("message").innerHTML =
"You are my favorite person in the world ❤️ Thank you for 6 beautiful months.";

}

function openSecret(){

var password = prompt("Enter the secret password ❤️");

if(password === "iloveyoucharithamma"){

window.location.href = "secret.html";

}

else{

alert("Wrong password 😝 Try again");

}

}

var startDate = new Date("2025-09-04");

function updateTimer(){

var now = new Date();

var diff = now - startDate;

var days = Math.floor(diff / (1000 * 60 * 60 * 24));

document.getElementById("timer").innerHTML =
days + " days of memories together ❤️";

}

setInterval(updateTimer,1000);

function explodeHearts(){

for(let i=0;i<20;i++){

let heart = document.createElement("div");

heart.innerHTML = "😘❤️";

heart.style.position="fixed";
heart.style.left=Math.random()*100+"%";
heart.style.top=Math.random()*100+"%";
heart.style.fontSize="30px";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},2000);

}

}
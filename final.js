var messages = [
"When we first met...",
"I didn't know you would become so important to me.",
"But slowly...",
"Our talks became my favorite part of the day.",
"You became more than a friend to me.",
"And these 6 months...",
"Have been the happiest part of my life.",
"So I just want to say...",
"Thank you for being in my life ❤️"
];

var i = 0;

function showFinal(){

if(i < messages.length){

document.getElementById("story").innerHTML = messages[i];
i++;

setTimeout(showFinal,2000);

}

}
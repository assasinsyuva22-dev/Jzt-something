// =========================
// The Little Adventure
// =========================

let current = 1;

const totalScreens = 10;

const answers = {};

// -----------------------------

const intro =

"Welcome 😊\n\nThis isn't just a website...\n\nIt's a little adventure.\n\nLet's see if we can know each other a little better. 🌸";

let i = 0;

function typeWriter(){

const box = document.querySelector(".typing");

if(i < intro.length){

box.innerHTML += intro.charAt(i);

i++;

setTimeout(typeWriter,40);

}

}

// -----------------------------

window.onload = function(){

typeWriter();

updateProgress();

};

// -----------------------------

function updateProgress(){

let percent = (current/totalScreens)*100;

document.getElementById("progressBar").style.width=percent+"%";

}

// -----------------------------

function nextScreen(){

document.getElementById("screen"+current).classList.remove("active");

current++;

document.getElementById("screen"+current).classList.add("active");

updateProgress();

window.scrollTo({

top:0,

behavior:"smooth"

});

}

// -----------------------------

function answer(question,value){

answers[question]=value;

nextScreen();

}

// -----------------------------

function saveDream(){

let dream=document.getElementById("dream").value.trim();

if(dream==""){

alert("Come on 😄 write something.");

return;

}

answers["Dream"]=dream;

nextScreen();

}
function showResult(){

document.getElementById("screen9").classList.remove("active");

document.getElementById("screen10").classList.add("active");

updateProgress();

let html=`

<h2>🌸 Here's what I learned</h2>

<p><b>Perfect Saturday</b><br>${answers.Saturday}</p>

<p><b>Dream Trip</b><br>${answers.Trip}</p>

<p><b>Best Quality</b><br>${answers.Quality}</p>

<p><b>Small Happiness</b><br>${answers.Happy}</p>

<p><b>First Place We'd Go</b><br>${answers.Meet}</p>

<p><b>Your Personality</b><br>${answers.Personality}</p>

<p><b>Your Dream</b><br>${answers.Dream}</p>

<hr>

<h2>😊 My Answers</h2>

<p>

🌊 Beach

🍕 Pizza

🇯🇵 Japan

❤️ Honesty

🌅 Watching sunsets

😂 Laughing until my stomach hurts

🚀 Building Precisz

</p>

<hr>

<h3>💜 One tiny request...</h3>

<p>

If you actually completed this adventure...

I'd love to know your answers too.

📸 Take a screenshot and send it to <b>Yuvaa</b> 😊

</p>

`;

document.getElementById("resultCard").innerHTML=html;

launchHearts();

}

// -----------------------------

function launchHearts(){

for(let i=0;i<40;i++){

let heart=document.createElement("div");

heart.innerHTML=Math.random()>0.5?"💜":"🌸";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-50px";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.pointerEvents="none";

heart.style.transition="6s linear";

document.body.appendChild(heart);

setTimeout(function(){

heart.style.transform="translateY(120vh) rotate(720deg)";

heart.style.opacity="0";

},100);

setTimeout(function(){

heart.remove();

},6000);

}

}
let selectedChoices=[];

function toggleChoice(button,value){

if(selectedChoices.includes(value)){

selectedChoices=selectedChoices.filter(item=>item!==value);

button.style.background="white";
button.style.color="#6c5ce7";

}else{

if(selectedChoices.length>=3){

alert("Choose only 3 😊");

return;

}

selectedChoices.push(value);

button.style.background="#6c5ce7";
button.style.color="white";

}

}

function saveChoices(){

if(selectedChoices.length!==3){

alert("Please choose exactly 3.");

return;

}

answers.Personality=selectedChoices.join(", ");

nextScreen();

}
const questions = [

{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Home Tool Markup Language",
"Hyper Tool Machine Language"
],
answer:"Hyper Text Markup Language"
},

{
question:"Which language is used for styling web pages?",
options:["Python","HTML","CSS","Java"],
answer:"CSS"
},

{
question:"Which language is used for web interactivity?",
options:["JavaScript","C++","SQL","Excel"],
answer:"JavaScript"
},

{
question:"Which HTML tag creates a hyperlink?",
options:["img","a","div","p"],
answer:"a"
},

{
question:"Which company developed Java?",
options:[
"Google",
"Apple",
"Sun Microsystems",
"Microsoft"
],
answer:"Sun Microsystems"
}

];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill("");
let timeLeft = 60;
let timer;

const quiz = document.getElementById("quiz");

function startTimer(){

timer = setInterval(()=>{

timeLeft--;

document.getElementById("timer").innerText =
`${timeLeft}s`;

if(timeLeft <= 0){
clearInterval(timer);
showResult();
}

},1000);

}

function loadQuestion(){

const q = questions[currentQuestion];

document.getElementById("questionNumber").innerText =
`Question ${currentQuestion+1}/${questions.length}`;

let html = `<div class="question">${q.question}</div>`;

q.options.forEach(option=>{

const checked =
userAnswers[currentQuestion] === option
? "checked"
: "";

html += `
<label class="option">
<input type="radio"
name="answer"
value="${option}"
${checked}>
${option}
</label>
`;

});

quiz.innerHTML = html;

updateProgress();

}

function saveAnswer(){

const selected =
document.querySelector('input[name="answer"]:checked');

if(selected){
userAnswers[currentQuestion] = selected.value;
}

}

function updateProgress(){

const progress =
((currentQuestion+1)/questions.length)*100;

document.getElementById("progressBar").style.width =
progress + "%";

}

document.getElementById("nextBtn")
.addEventListener("click",()=>{

saveAnswer();

if(currentQuestion < questions.length-1){

currentQuestion++;
loadQuestion();

}else{

showResult();

}

});

document.getElementById("prevBtn")
.addEventListener("click",()=>{

saveAnswer();

if(currentQuestion > 0){

currentQuestion--;
loadQuestion();

}

});

function showResult(){

saveAnswer();

clearInterval(timer);

let score = 0;

for(let i=0;i<questions.length;i++){

if(userAnswers[i] === questions[i].answer){
score++;
}

}

let message = "";

if(score === questions.length){
message = "🏆 Perfect Score!";
}
else if(score >= 3){
message = "🎉 Great Job!";
}
else{
message = "📚 Keep Practicing!";
}

document.querySelector(".quiz-container").innerHTML = `
<div class="result">
<h2>${message}</h2>
<p>Your Score: ${score}/${questions.length}</p>
<button onclick="location.reload()">
Restart Quiz
</button>
</div>
`;

}

loadQuestion();
startTimer();


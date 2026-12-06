const questions = [
  {subject:"Mathematics",question:"What does a variable represent?",answers:["A value that can change","A fixed shape","A type of computer"],correct:0,explain:"A variable is a letter or symbol that represents a value that can change."},
  {subject:"Mathematics",question:"What does an equation show?",answers:["A list of shapes","That two expressions have the same value","A computer instruction"],correct:1,explain:"An equation states that two mathematical expressions are equal."},
  {subject:"Science",question:"What is the smallest basic unit of a living organism?",answers:["An atom","An organ","A cell"],correct:2,explain:"A cell is the smallest basic unit of a living organism."},
  {subject:"Science",question:"What is a hypothesis?",answers:["A testable possible explanation or prediction","A final answer that cannot change","A type of energy"],correct:0,explain:"A hypothesis is a possible explanation or prediction that can be tested."},
  {subject:"Computer Science",question:"Which choice is an example of hardware?",answers:["A web browser","A keyboard","A computer game program"],correct:1,explain:"A keyboard is a physical computer part, so it is hardware."},
  {subject:"Computer Science",question:"What is an algorithm?",answers:["A computer screen","A storage device","A sequence of steps to solve a problem"],correct:2,explain:"An algorithm is a clear sequence of steps used to complete a task or solve a problem."}
];
const $ = id => document.getElementById(id);
let questionIndex = 0, roundScore = 0, answered = false;
let flowers = Number(localStorage.getItem("studyGardenFlowers") || 0);

function showQuestion(){
  const q=questions[questionIndex]; answered=false;
  $("questionCount").textContent=`Question ${questionIndex+1} of ${questions.length}`;
  $("quizSubject").textContent=q.subject;
  $("questionText").textContent=q.question;
  $("roundScore").textContent=roundScore;
  $("quizProgress").style.width=`${(questionIndex+1)/questions.length*100}%`;
  $("feedback").textContent="Choose the best answer to see your feedback.";
  $("feedback").className="feedback";
  $("nextQuestion").disabled=true;
  $("nextQuestion").textContent=questionIndex===questions.length-1?"Finish quiz ✓":"Next question →";
  $("answerList").innerHTML="";
  q.answers.forEach((answer,i)=>{
    const button=document.createElement("button");
    button.className="answer-option";button.textContent=answer;
    button.addEventListener("click",()=>chooseAnswer(i,button));
    $("answerList").appendChild(button);
  });
}
function chooseAnswer(choice,button){
  if(answered)return;answered=true;
  const q=questions[questionIndex];
  [...$("answerList").children].forEach((el,i)=>{el.disabled=true;if(i===q.correct)el.classList.add("correct");});
  if(choice===q.correct){
    roundScore++;flowers++;localStorage.setItem("studyGardenFlowers",String(flowers));
    $("feedback").textContent=`Correct! ${q.explain}`;
    $("feedback").className="feedback good";
    showFlowerPop();renderGarden();
  }else{
    button.classList.add("incorrect");
    $("feedback").textContent=`Not quite. ${q.explain}`;
    $("feedback").className="feedback try";
  }
  $("roundScore").textContent=roundScore;$("nextQuestion").disabled=false;
}
function showFlowerPop(){
  const pop=$("flowerPop");pop.classList.remove("show");void pop.offsetWidth;pop.classList.add("show");
}
function renderGarden(){
  $("flowerCount").textContent=flowers;
  $("emptyGarden").hidden=flowers>0;
  const bed=$("earnedFlowers");bed.innerHTML="";
  const shown=Math.min(flowers,60);
  for(let i=0;i<shown;i++){const f=document.createElement("span");f.textContent=["🌸","🌼","🌷","🌻","💮"][i%5];f.setAttribute("aria-hidden","true");bed.appendChild(f);}
  if(flowers>60){const extra=document.createElement("span");extra.textContent=`+${flowers-60} more`;extra.style.fontSize=".9rem";bed.appendChild(extra);}
}
$("nextQuestion").addEventListener("click",()=>{
  if(questionIndex<questions.length-1){questionIndex++;showQuestion();}
  else{$("questionText").textContent=`You finished the quiz!`; $("quizSubject").textContent="Garden progress";$("answerList").innerHTML="";$("feedback").textContent=`You earned ${roundScore} flower${roundScore===1?"":"s"} this round. Your garden now has ${flowers} total.`;$("feedback").className="feedback good";$("nextQuestion").disabled=true;$("nextQuestion").textContent="Quiz completed ✓";}
});
$("restartQuiz").addEventListener("click",()=>{questionIndex=0;roundScore=0;showQuestion();});
$("resetProgress").addEventListener("click",()=>{
  if(confirm("Reset your flower collection? This cannot be undone.")){flowers=0;localStorage.removeItem("studyGardenFlowers");renderGarden();}
});
document.querySelectorAll(".vocab-card").forEach(card=>card.addEventListener("click",()=>card.classList.toggle("open")));
document.querySelectorAll(".filter-button").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".filter-button").forEach(b=>b.classList.remove("active"));button.classList.add("active");
  const filter=button.dataset.filter;
  document.querySelectorAll(".vocab-card").forEach(card=>{card.hidden=filter!=="all"&&card.dataset.subject!==filter;});
}));
$("menuToggle").addEventListener("click",()=>{
  const nav=$("mainNav"),open=nav.classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{$("mainNav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");}));
renderGarden();showQuestion();

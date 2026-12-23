const questions = [
 {category:'GENERAL KNOWLEDGE',q:'Which is the largest planet in our solar system?',a:['Earth','Jupiter','Saturn','Mars'],correct:1,why:'Jupiter is the largest planet in our solar system.'},
 {category:'SCIENCE',q:'What is the chemical symbol for water?',a:['O₂','CO₂','H₂O','NaCl'],correct:2,why:'A water molecule contains two hydrogen atoms and one oxygen atom.'},
 {category:'TECHNOLOGY',q:'What does HTML stand for?',a:['HyperText Markup Language','High Transfer Machine Link','Hyper Tool Multi Language','Home Text Markup Link'],correct:0,why:'HTML is the standard markup language used to structure web pages.'},
 {category:'GENERAL KNOWLEDGE',q:'Which is the capital of Japan?',a:['Seoul','Beijing','Tokyo','Bangkok'],correct:2,why:'Tokyo is the capital of Japan.'},
 {category:'SCIENCE',q:'Which gas do plants absorb during photosynthesis?',a:['Oxygen','Carbon dioxide','Nitrogen','Hydrogen'],correct:1,why:'Plants absorb carbon dioxide and use light energy during photosynthesis.'},
 {category:'TECHNOLOGY',q:'Which of these is a JavaScript framework/library for user interfaces?',a:['React','Django','Laravel','Flask'],correct:0,why:'React is a JavaScript library for building user interfaces.'},
 {category:'GENERAL KNOWLEDGE',q:'How many sides does a hexagon have?',a:['Five','Six','Seven','Eight'],correct:1,why:'A hexagon has six sides.'},
 {category:'SCIENCE',q:'What is the nearest star to Earth?',a:['Sirius','Polaris','The Sun','Vega'],correct:2,why:'The Sun is the nearest star to Earth.'}
];
let current=0,score=0,selected=false,review=[];
const $=id=>document.getElementById(id);
function render(){
 const item=questions[current];selected=false;
 $('question-count').textContent=`Question ${current+1} of ${questions.length}`;
 $('score-label').textContent=`Score: ${score}`;
 $('progress-fill').style.width=`${(current/questions.length)*100}%`;
 $('category').textContent=item.category;$('question').textContent=item.q;
 $('feedback').textContent='Choose the best answer.';$('next-btn').disabled=true;
 $('next-btn').textContent=current===questions.length-1?'See results →':'Next question →';
 $('answers').innerHTML='';
 item.a.forEach((answer,index)=>{const button=document.createElement('button');button.className='answer';button.textContent=`${String.fromCharCode(65+index)}.  ${answer}`;button.addEventListener('click',()=>choose(index));$('answers').append(button);});
}
function choose(index){
 if(selected)return;selected=true;const item=questions[current];const correct=index===item.correct;
 if(correct)score++;review.push({question:item.q,chosen:item.a[index],answer:item.a[item.correct],correct});
 [...$('answers').children].forEach((button,i)=>{button.disabled=true;if(i===item.correct)button.classList.add('correct');else if(i===index)button.classList.add('wrong');});
 $('feedback').textContent=correct?'Correct! Well done.':`Not quite. ${item.why}`;
 $('score-label').textContent=`Score: ${score}`;$('next-btn').disabled=false;
}
function finish(){
 $('quiz-card').classList.add('hidden');$('result-card').classList.remove('hidden');
 const percent=Math.round(score/questions.length*100);
 $('result-title').textContent=percent>=80?'Excellent work!':percent>=50?'Good effort!':'Keep practising!';
 $('final-score').textContent=`${score} / ${questions.length}`;
 $('result-message').textContent=`You answered ${percent}% correctly. Every attempt is a chance to learn.`;
 $('review').innerHTML='';review.forEach((item,i)=>{const p=document.createElement('p');p.textContent=`${i+1}. ${item.question} — ${item.correct?'Correct':'Answer: '+item.answer}`;$('review').append(p);});
}
$('next-btn').addEventListener('click',()=>{if(!selected)return;if(current<questions.length-1){current++;render();}else finish();});
$('restart-btn').addEventListener('click',()=>{current=0;score=0;review=[];$('result-card').classList.add('hidden');$('quiz-card').classList.remove('hidden');render();});
render();

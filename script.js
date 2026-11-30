let mathInputA = document.querySelector(".mathinputA");
let mathInputB = document.querySelector(".mathinputB");
let mathInputC = document.querySelector(".mathinputC");
let quizResult = document.querySelector(".results");
let resultScore = document.querySelector("h4");
let score = 0;
let colorResults = document.querySelector("#colorbutton");
let colorWords = document.querySelector("#colorWord")

quizResult.addEventListener('click', function(){
let isCorrect = document.querySelector('input[name="question1"]:checked')?.value;
  console.log(isCorrect)
if (isCorrect === 'no') {
  score = score + 1;
  console.log('Correct!');
} else {
  score + 0;
}
let isCorrect2 = document.querySelector('input[name="question2"]:checked')?.value;
  console.log(isCorrect2)
if (isCorrect2 === 'no') {
  score = score + 1;
  console.log('Correct!');
} else {
  score + 0;
}
let isCorrect3 = document.querySelector('input[name="question3"]:checked')?.value;
  console.log(isCorrect3)
if (isCorrect3 === '1932') {
  score = score + 1;
  console.log('Correct!');
} else {
  score + 0;
}
let isCorrect4 = document.querySelector('input[name="question4"]:checked')?.value;
  console.log(isCorrect4)
if (isCorrect4 === 'Lego Ideas') {
  score = score + 1;
  console.log('Correct!');
} else {
  score + 0;
}
let answer1 = Number(mathInputA.value);
  if (answer1 === 45){
    score = score + 1;
  console.log('Correct!');
} else {
  score + 0;
  }
let answer2 = Number(mathInputB.value);
  if (answer2 === 6){
    score = score + 1;
  console.log('Correct!');
} else {
  score + 0;
  }
let answer3 = Number(mathInputC.value);
  if (answer3 === 590){
    score = score + 1;
  console.log('Correct!');
} else {
  score + 0;
  }
    console.log(score);
    resultScore.innerHTML = `Your score is ${score} out of 7!`;
});

colorResults.addEventListener('click', function() {
  colorWords.innerHTML = "Yeah, this doesn't do anything, cool color tho";
});
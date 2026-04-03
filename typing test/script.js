const testItem = document.getElementById("textDisplay");
const inputItem = document.getElementById("textInput");
const timeName = document.getElementById("timeName");
const time = document.getElementById("time");
const cwName = document.getElementById("cwName");
const cw = document.getElementById("cw");
const restartBtn = document.getElementById("restartBtn");
const thirty = document.getElementById("thirty");
const sixty = document.getElementById("sixty");
const beg = document.getElementById("beg");
const pro = document.getElementById("pro");

let wordNo = 1;
let wordsSubmitted = 0;
let wordsCorrect = 0;
let timer = 30;
let flag = 0;
let factor = 2;
let seconds;
let difficulty = 1;

displayTest(difficulty);

// INPUT
inputItem.addEventListener('input', function(event) {
  if (flag === 0) {
    flag = 1;
    timeStart();
  }

  const charEntered = event.data || "";

  if (/\s/g.test(charEntered)) {
    checkWord();
  } else {
    currentWord();
  }
});

// TIMER START
function timeStart() {
  limitInvisible();

  seconds = setInterval(function () {
    let currentTime = parseInt(time.innerText);
    currentTime--;

    time.innerText = currentTime;

    if (currentTime < 0) {
      clearInterval(seconds);
      timeOver();
    }
  }, 1000);
}

// TIME OVER
function timeOver() {
  inputItem.disabled = true;
  restartBtn.focus();
  displayScore();
}

// DISPLAY SCORE
function displayScore() {
  let percentageAcc = 0;

  if (wordsSubmitted !== 0) {
    percentageAcc = Math.floor((wordsCorrect / wordsSubmitted) * 100);
  }

  time.classList.add("current");
  cw.classList.add("current");

  time.innerText = percentageAcc + "%";
  timeName.innerText = "Accuracy";

  cw.innerText = factor * wordsCorrect;
  cwName.innerText = "WPM";
}

// CURRENT WORD CHECK
function currentWord() {
  const wordEntered = inputItem.value;
  const currentSpan = document.getElementById("word" + wordNo);

  const actualWord = currentSpan.innerText.trim();

  if (wordEntered === actualWord.substring(0, wordEntered.length)) {
    colorSpan("word" + wordNo, 2);
  } else {
    colorSpan("word" + wordNo, 3);
  }
}

// CHECK WORD
function checkWord() {
  const wordEntered = inputItem.value.trim();
  inputItem.value = '';

  const wordID = "word" + wordNo;
  const checkSpan = document.getElementById(wordID);

  wordNo++;
  wordsSubmitted++;

  if (checkSpan.innerText.trim() === wordEntered) {
    colorSpan(wordID, 1);
    wordsCorrect++;
    cw.innerText = wordsCorrect;
  } else {
    colorSpan(wordID, 3);
  }

  if (wordNo > 40) {
    displayTest(difficulty);
  } else {
    colorSpan("word" + wordNo, 2);
  }
}

// COLOR WORDS
function colorSpan(id, color) {
  const span = document.getElementById(id);

  span.classList.remove('correct', 'wrong', 'current');

  if (color === 1) span.classList.add('correct');
  else if (color === 2) span.classList.add('current');
  else span.classList.add('wrong');
}

// DISPLAY TEST
function displayTest(diff) {
  wordNo = 1;
  testItem.innerHTML = '';

  let words = randomWords(diff);

  words.forEach((word, i) => {
    let span = document.createElement('span');
    span.innerText = word;
    span.id = "word" + (i + 1);
    testItem.appendChild(span);
  });

  colorSpan("word1", 2);
}

// RANDOM WORDS
function randomWords(diff) {
  let wordArray = diff === 1 ? ["cat","dog","apple","ball","car"] : ["development","computer","analysis","network","database"];

  let selected = [];

  for (let i = 0; i < 40; i++) {
    let rand = Math.floor(Math.random() * wordArray.length);
    selected.push(wordArray[rand] + " ");
  }

  return selected;
}

// UI CONTROL
function limitInvisible() {
  thirty.style.visibility = 'hidden';
  sixty.style.visibility = 'hidden';
  beg.style.visibility = 'hidden';
  pro.style.visibility = 'hidden';
}
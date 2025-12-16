const startScreen = document.getElementById("start-screen");
    const quizScreen = document.getElementById("quiz-screen");
    const resultScreen = document.getElementById("result-screen");
    const startButton = document.getElementById("start-btn");
    const questionText = document.getElementById("question-text");
    const answersContainer = document.getElementById("answers-container");
    const currentQuestionSpan = document.getElementById("current-question");
    const totalQuestionsSpan = document.getElementById("total-questions");
    const scoreSpan = document.getElementById("score");
    const finalScoreSpan = document.getElementById("final-score");
    const maxScoreSpan = document.getElementById("max-score");
    const resultMessage = document.getElementById("result-message");
    const restartButton = document.getElementById("restart-btn");
    const progressBar = document.getElementById("progress");
    

const quizQuestions = [
  {
    question: "Who is known as the creator in the Hindu Trinity (Trimurti)?",
    answers: [
      { text: "Brahma", correct: true },
      { text: "Vishnu", correct: false },
      { text: "Shiva", correct: false },
      { text: "Indra", correct: false }
    ]
  },
  {
    question: "Which goddess is considered the goddess of learning and wisdom?",
    answers: [
      { text: "Lakshmi", correct: false },
      { text: "Parvati", correct: false },
      { text: "Saraswati", correct: true },
      { text: "Durga", correct: false }
    ]
  },
  {
    question: "Who wrote the Ramayana?",
    answers: [
      { text: "Valmiki", correct: true },
      { text: "Veda Vyasa", correct: false },
      { text: "Tulsidas", correct: false },
      { text: "Kalidasa", correct: false }
    ]
  },
  {
    question: "In Mahabharata, who was the eldest Pandava?",
    answers: [
      { text: "Arjuna", correct: false },
      { text: "Bhima", correct: false },
      { text: "Yudhishthira", correct: true },
      { text: "Nakul", correct: false }
    ]
  },
  {
    question: "What is the mount (vahana) of Lord Vishnu?",
    answers: [
      { text: "Nandi", correct: false },
      { text: "Garuda", correct: true },
      { text: "Lion", correct: false },
      { text: "Elephant", correct: false }
    ]
  },
  {
    question: "Who killed Ravana in the Ramayana?",
    answers: [
      { text: "Lakshmana", correct: false },
      { text: "Hanuman", correct: false },
      { text: "Rama", correct: true },
      { text: "Bharata", correct: false }
    ]
  },
  {
    question: "Which river is considered the holiest in Hinduism?",
    answers: [
      { text: "Godavari", correct: false },
      { text: "Yamuna", correct: false },
      { text: "Ganga", correct: true },
      { text: "Saraswati", correct: false }
    ]
  },
  {
    question: "What is the weapon of Lord Shiva?",
    answers: [
      { text: "Trishul (Trident)", correct: true },
      { text: "Chakra", correct: false },
      { text: "Sword", correct: false },
      { text: "Bow", correct: false }
    ]
  },
  {
    question: "Who is the mother of Lord Ganesha?",
    answers: [
      { text: "Saraswati", correct: false },
      { text: "Parvati", correct: true },
      { text: "Lakshmi", correct: false },
      { text: "Durga", correct: false }
    ]
  },
  {
    question: "Which epic describes the battle of Kurukshetra?",
    answers: [
      { text: "Ramayana", correct: false },
      { text: "Mahabharata", correct: true },
      { text: "Puranas", correct: false },
      { text: "Vedas", correct: false }
    ]
  },
  {
    question: "Who is known as the monkey god?",
    answers: [
      { text: "Sugriva", correct: false },
      { text: "Hanuman", correct: true },
      { text: "Bali", correct: false },
      { text: "Jambavan", correct: false }
    ]
  },
  {
    question: "Which demon king had a boon that he could only be killed by a woman?",
    answers: [
      { text: "Mahishasura", correct: true },
      { text: "Ravana", correct: false },
      { text: "Kumbhakarna", correct: false },
      { text: "Hiranyakashipu", correct: false }
    ]
  },
  {
    question: "Who gave the Bhagavad Gita’s teachings to Arjuna?",
    answers: [
      { text: "Bhishma", correct: false },
      { text: "Krishna", correct: true },
      { text: "Drona", correct: false },
      { text: "Karna", correct: false }
    ]
  },
  {
    question: "Which goddess is worshipped during Diwali for wealth and prosperity?",
    answers: [
      { text: "Saraswati", correct: false },
      { text: "Parvati", correct: false },
      { text: "Lakshmi", correct: true },
      { text: "Durga", correct: false }
    ]
  },
  {
    question: "What animal’s head does Lord Ganesha have?",
    answers: [
      { text: "Lion", correct: false },
      { text: "Elephant", correct: true },
      { text: "Horse", correct: false },
      { text: "Cow", correct: false }
    ]
  }
];

let currentQuestionIndex=0;
let score=0;
let answersDisabled=false;

totalQuestionsSpan.textContent=quizQuestions.length;
maxScoreSpan.textContent=quizQuestions.length;

startButton.addEventListener("click",startQuiz);
resetButton.addEventListener("click",restartQuiz);

function startQuiz(){
  currentQuestionIndex=0;
  score=0;
  scoreSpan.textContent=0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();

}

function showQuestion(){
  answersDisabled=false;
  const currentQuestion=quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent=currentQuestionIndex+1;

  const progressPercent=(currentQuestionIndex/quizQuestions.length)*100;
  progressBar.style.width=progressPercent+"%";

  questionText.textContent=currentQuestion.question;
  answersContainer.innerHTML="";

  currentQuestion.answers.forEach((answers)=>{
    const button=document.createElement("button");
    button.textContent=answers.text;
    button.classList.add("answer-btn");
    button.dataset.correct=answers.correct;
    button.addEventListener("click",selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event){
  if(answersDisabled) return;
  answersDisabled=true;

  const selectedButton=event.target;
  const isCorrect=selectedButton.dataset.correct=="true";

Array.from(answersContainer.children).forEach((button) => {

  if(button.dataset.correct=="true"){
    button.classList.add("correct");
  }
  else if(button==selectedButton){
    button.classList.add("incorrect");
  }
});


if(isCorrect){ score++; scoreSpan.textContent=score; }

setTimeout(()=>{
  currentQuestionIndex++;
  if(currentQuestionIndex<quizQuestions.length){
    showQuestion();
  }
  else{
    showResults();
  }
},1000);
}

function showResults() {
      quizScreen.classList.remove("active");
      resultScreen.classList.add("active");

      finalScoreSpan.textContent = score;
      const percentage = (score / quizQuestions.length) * 100;

      if (percentage === 100) {
        resultMessage.textContent = "Perfect! You're a genius!";
      } else if (percentage >= 80) {
        resultMessage.textContent = "Great job! You know your stuff!";
      } else if (percentage >= 60) {
        resultMessage.textContent = "Good effort! Keep learning!";
      } else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! Try again to improve!";
      } else {
        resultMessage.textContent = "Keep studying! You'll get better!";
      }
    }
function restartQuiz() {
      resultScreen.classList.remove("active");
      startQuiz();
    }

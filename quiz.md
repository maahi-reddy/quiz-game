[Start Screen]
      |
      | (Click "Start")
      v
 [startQuiz()]
      |
      v
[Quiz Screen]  <-- currentQuestionIndex = 0
      |
      | showQuestion()
      v
[Question + Answers displayed]
      |
      | (User clicks an answer)
      v
 [selectAnswer()]
      |
      |-- marks correct/incorrect
      |-- updates score if correct
      v
  Wait 1 second
      |
      v
[Check if more questions?]
      | Yes
      v
[Next Question] -- showQuestion() -- loop back to Quiz Screen
      |
      | No
      v
[showResults()]
      |
      v
[Result Screen]  <-- shows final score & message
      |
      | (Click "Restart")
      v
[restartQuiz()] --> goes back to startQuiz() --> back to Quiz Screen

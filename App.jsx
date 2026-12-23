import React, { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars",
    explanation: "Mars is called the Red Planet because iron oxide on its surface gives it a reddish appearance."
  },
  {
    question: "Which animal is known as the King of the Jungle?",
    options: ["Tiger", "Elephant", "Lion", "Leopard"],
    answer: "Lion",
    explanation: "The lion is popularly known as the King of the Jungle."
  },
  {
    question: "What is the largest ocean in the world?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean",
    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
  },
  {
    question: "Who invented the telephone?",
    options: ["Thomas Edison", "Alexander Graham Bell", "Newton", "Einstein"],
    answer: "Alexander Graham Bell",
    explanation: "Alexander Graham Bell is widely credited with inventing the practical telephone."
  },
  {
    question: "Which is the fastest land animal?",
    options: ["Lion", "Horse", "Cheetah", "Deer"],
    answer: "Cheetah",
    explanation: "The cheetah is the fastest land animal, capable of reaching very high speeds over short distances."
  },
  {
    question: "How many colors are there in a rainbow?",
    options: ["Five", "Six", "Seven", "Eight"],
    answer: "Seven",
    explanation: "A rainbow is traditionally described as having seven colors."
  },
  {
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: "Carbon dioxide",
    explanation: "Plants absorb carbon dioxide and use it during photosynthesis to make food."
  },
  {
    question: "Which country is famous for the Eiffel Tower?",
    options: ["Italy", "France", "Germany", "Spain"],
    answer: "France",
    explanation: "The Eiffel Tower is a famous landmark located in Paris, France."
  },
  {
    question: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    answer: "2",
    explanation: "2 is the smallest prime number and the only even prime number."
  },
  {
    question: "Which organ pumps blood throughout the human body?",
    options: ["Brain", "Lungs", "Heart", "Kidney"],
    answer: "Heart",
    explanation: "The heart pumps blood through the circulatory system."
  }
];

function App() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const selectedAnswer = answers[current];

  const score = questions.reduce((total, q, index) => {
    return total + (answers[index] === q.answer ? 1 : 0);
  }, 0);

  const handleSelect = (option) => {
    setAnswers({
      ...answers,
      [current]: option
    });
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length !== questions.length) {
      alert("Please answer all questions before submitting!");
      return;
    }
    setSubmitted(true);
  };

  const restartQuiz = () => {
    setCurrent(0);
    setAnswers({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="container">
        <div className="result-card">
          <h1>🎉 Quiz Completed!</h1>
          <h2>Your Final Score</h2>

          <div className="score-circle">
            {score}/{questions.length}
          </div>

          <h3>
            {score >= 8
              ? "Excellent Performance! 🏆"
              : score >= 5
              ? "Good Job! 👏"
              : "Keep Practicing! 💪"}
          </h3>

          <p>Correct Answers: {score}</p>
          <p>Incorrect Answers: {questions.length - score}</p>
          <p>Percentage: {(score / questions.length) * 100}%</p>

          <button className="restart-btn" onClick={restartQuiz}>
            🔄 Restart Quiz
          </button>
        </div>

        <h1 className="review-title">Answer Review</h1>

        {questions.map((q, index) => (
          <div className="review-card" key={index}>
            <h3>
              {index + 1}. {q.question}
            </h3>

            <p className={
              answers[index] === q.answer ? "correct" : "wrong"
            }>
              Your Answer: {answers[index]}
            </p>

            <p className="correct">
              Correct Answer: {q.answer}
            </p>

            <p className="explanation">
              Explanation: {q.explanation}
            </p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="container">
      <div className="quiz-card">
        <h1>🧠 Brain Challenge Quiz</h1>
        <p>Test Your Knowledge!</p>

        <div className="progress-info">
          Question {current + 1} of {questions.length}
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((current + 1) / questions.length) * 100}%`
            }}
          ></div>
        </div>

        <h2>{questions[current].question}</h2>

        <div className="options">
          {questions[current].options.map((option, index) => (
            <button
              key={index}
              className={
                selectedAnswer === option
                  ? "option selected"
                  : "option"
              }
              onClick={() => handleSelect(option)}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>

        <div className="navigation">
          <button
            className="nav-btn"
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
          >
            Previous
          </button>

          {current === questions.length - 1 ? (
            <button className="submit-btn" onClick={handleSubmit}>
              Submit Quiz
            </button>
          ) : (
            <button
              className="next-btn"
              onClick={() => setCurrent(current + 1)}
            >
              Next
            </button>
          )}
        </div>

        <p className="answered">
          Answered: {Object.keys(answers).length}/{questions.length}
        </p>
      </div>
    </div>
  );
}

export default App;
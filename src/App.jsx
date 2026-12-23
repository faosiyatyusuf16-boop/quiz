import { useState } from "react";
import { questions } from "./questions";
import RegistrationForm from "./components/RegistrationForm";

function App() {
  const [player, setPlayer] = useState(null); // Stores submitted form data
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const isFinished = current >= questions.length;
  const currentQuestion = questions[current];

  const handleStartQuiz = (formData) => {
    setPlayer(formData);
  };

  const handleAnswer = (option) => {
    if (selected) return;

    setSelected(option);

    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      setSelected(null);
      setCurrent(current + 1);
    }, 800);
  };

  const restartQuiz = () => {
    setPlayer(null); // Returns to the registration form
    setCurrent(0);
    setScore(0);
    setSelected(null);
  };

  return (
    <div className="container">
      {!player ? (
        /* SCREEN 1: REGISTRATION FORM */
        <RegistrationForm
          onStartQuiz={handleStartQuiz}
          totalQuestions={questions.length}
        />
      ) : isFinished ? (
        /* SCREEN 3: PERSONALIZED RESULTS */
        <div className="card">
          <h1>Quiz Completed!</h1>
          <p className="subtitle">
            Candidate:{" "}
            <strong>
              {player.firstName} {player.lastName}
            </strong>{" "}
            ({player.quizTrack})
          </p>
          <p className="score-box">
            Final Score: <strong>{score}</strong> / {questions.length}
          </p>
          {player.goal && (
            <p className="note-text">Your Note: "{player.goal}"</p>
          )}
          <button className="primary-btn" onClick={restartQuiz}>
            Take Quiz Again
          </button>
        </div>
      ) : (
        /* SCREEN 2: ACTIVE QUIZ */
        <div className="card">
          <div className="quiz-top">
            <span>Player: {player.firstName}</span>
            <span>
              Question {current + 1} of {questions.length}
            </span>
          </div>

          <h2>{currentQuestion.question}</h2>

          <div className="options">
            {currentQuestion.options.map((option) => {
              let btnClass = "option-btn";
              if (selected) {
                if (option === currentQuestion.answer) btnClass += " correct";
                else if (option === selected) btnClass += " wrong";
              }

              return (
                <button
                  key={option}
                  className={btnClass}
                  onClick={() => handleAnswer(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

import { useState } from "react";
import { questions } from "./questions";
import AuthScreen from "./components/AuthScreen";

function App() {
  const [player, setPlayer] = useState(null);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const isFinished = current >= questions.length;
  const currentQuestion = questions[current];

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

  const playAgain = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
  };

  const logout = () => {
    setPlayer(null);
    setCurrent(0);
    setScore(0);
    setSelected(null);
  };

  return (
    <div className="container">
      {!player ? (
        /* SCREEN 1: REGISTER OR LOGIN */
        <AuthScreen
          onLoginSuccess={(user) => setPlayer(user)}
          totalQuestions={questions.length}
        />
      ) : isFinished ? (
        /* SCREEN 3: RESULTS SCREEN */
        <div className="card">
          <h1>Quiz Completed!</h1>
          <p className="subtitle">
            Player:{" "}
            <strong>
              {player.firstName} {player.lastName}
            </strong>{" "}
            ({player.difficulty})
          </p>
          <p className="score-box">
            Final Score: <strong>{score}</strong> / {questions.length}
          </p>
          {player.note && (
            <p className="note-text">Your Note: "{player.note}"</p>
          )}
          <button className="primary-btn" onClick={playAgain}>
            Play Again
          </button>
          <button className="secondary-btn" onClick={logout}>
            Log Out
          </button>
        </div>
      ) : (
        /* SCREEN 2: ACTIVE QUIZ */
        <div className="card">
          <div className="quiz-top">
            <span>Hi, {player.firstName}!</span>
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

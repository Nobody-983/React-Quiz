export function Quiz({quiz, currentIndex, setCurrentIndex, currentQuestion, score, setScore }) {
    
  if (currentIndex >= quiz.length) {
    // Quiz finished
    return (
      <div>
        <h2>Quiz Finished!</h2>
        <p>Score: {score} / {quiz.length}</p>
      </div>
    );
  } else {
    return (
      <div>

        <h2>{currentQuestion.question}</h2>
        {Object.entries(currentQuestion.options).map(([key, value]) => (
          <button
            key={key}
            onClick={() => {
              if (key === currentQuestion.answer) {
                setScore(score + 1);
              }
              setCurrentIndex(currentIndex + 1);
            }}
          >
            {key}: {value}
          </button>
        ))}
           
        
      </div>
    )
  }
}
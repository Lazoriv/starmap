const Feedback = ({ userInput, correctAnswer }) => {

  return (
    <div className="feedback">
      {userInput.split('').map((char, index) => {

        const isCorrect =
          char.toLowerCase() === correctAnswer[index]?.toLowerCase();

        return (
          <span
            key={index}
            style={{
              color: isCorrect ? '#2e7d32' : '#d32f2f',
              fontWeight: 'bold'
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
};

export default Feedback;
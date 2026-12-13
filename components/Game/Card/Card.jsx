import Question from "../Question";
import Feedback from "../Feedback";
import Attempts from "./Attempts";
import { useEffect, useRef } from "react";
import { useTypingLogic } from "../../../hooks/useTypingLogic";
import Input from "../../Input/Input";
import Button from "../../Button/Button";

const Card = ({ question, onNext, addMistake }) => {

  const inputRef = useRef(null);

  const {
    userInput,
    attempts,
    isCorrect,
    handleInput,
    reset
  } = useTypingLogic(question, addMistake);

  useEffect(() => {
    reset();
    inputRef.current?.focus();
  }, [question]);

  const handleNext = () => {
    reset();
    onNext();
  };

  return (
    <div className="card">

      <Attempts attempts={attempts} />

      <Question text={question.question} />

      <Feedback
        userInput={userInput}
        correctAnswer={question.answer}
      />

      <div className="card__input">
        <Input
          ref={inputRef}
          value={userInput}
          setValue={handleInput}
          placeholder="Type your answer"
          className="input"
          onEnter={() => {
            if (isCorrect) handleNext();
          }}
        />
      </div>

      <Button
        className="btn"
        onClick={handleNext}
        disabled={!isCorrect}
      >
        Next
      </Button>

    </div>
  );
};

export default Card;
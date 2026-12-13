import { useState } from "react";

export const useTypingLogic = (question, addMistake) => {

  const [userInput, setUserInput] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const isCorrect =
    userInput.trim().toLowerCase() ===
    question.answer.toLowerCase();

  const handleInput = (value) => {

    const correct = question.answer;

    if (isCorrect && value.length > userInput.length) {
      return;
    }

    if (value.length < userInput.length) {
      setUserInput(value);
      setIsLocked(false);
      return;
    }

    if (isLocked) return;

    const newChar = value[value.length - 1];
    const index = userInput.length;

    const isCorrectChar =
      newChar.toLowerCase() === correct[index]?.toLowerCase();

    if (!isCorrectChar) {

      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      setUserInput(value);
      setIsLocked(true);

      if (newAttempts >= 5) {
        addMistake();
        setUserInput(correct);
      }

      return;
    }

    setUserInput(value);
  };

  const reset = () => {
    setUserInput('');
    setAttempts(0);
    setIsLocked(false);
  };

  return {
    userInput,
    attempts,
    isCorrect,
    handleInput,
    reset
  };
};

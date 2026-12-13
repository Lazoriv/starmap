import { useState } from "react";

const AnswerInput = () => {

  const [value, setValue] = useState("");

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Type your answer"
    />
  );
};

export default AnswerInput;
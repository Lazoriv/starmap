import React from 'react';
import './style.scss';

const Input = React.forwardRef(
  ({ value, setValue, onEnter, ...props }, ref) => {

    const handleKeyDown = (e) => {
      if (e.key === "Enter") {
        onEnter?.();
      }
    };

    return (
      <input
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        {...props}
      />
    );
  }
);

export default Input;
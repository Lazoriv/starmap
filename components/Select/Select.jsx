import { useState } from "react";
import "./style.scss";

const Select = ({ currentLesson, options, id, onChange }) => {

    const [open, setOpen] = useState(false);

    const handleSelectChange = (e) => {
        onChange(e.target.value);
        setOpen(false);
    };

    return (
        <div className={`select-wrapper ${open ? "open" : ""}`}>
            <select
                id={id}
                value={currentLesson}
                onChange={handleSelectChange}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}
                onClick={() => setOpen(prev => !prev)}
            >
                <option value="">Lessons</option>

                {options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Select;
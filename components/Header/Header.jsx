import Select from "../Select/Select";
import questions from "../../data/questions.json";
import './style.scss';
import Button from "../Button/Button";

const Header = ({ currentLesson, setCurrentLesson, user, onLogout }) => {

    const lessonOptions = Object.keys(questions).map(lesson => ({
        value: lesson,
        label: lesson.replace("lesson", "Lesson ")
    }));

    const handleChange = (value) => {
		setCurrentLesson(value);
	};

  return (
    <header className="header">
        <div className="header__container">
            <h3>Hello, {user}</h3>
            <Select
                id="lesson-select"
                currentLesson={currentLesson}
                options={lessonOptions}
                onChange={handleChange}
            />
            <Button onClick={onLogout} className="btn">
                Logout
            </Button>
        </div>
        
    </header>
  )
}

export default Header;

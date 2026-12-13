import questions from "../../data/questions.json";
import { useEffect, useRef, useState } from "react";
import ProgressBar from "../Game/ProgressBar";
import Card from "../Game/Card/Card";
import './style.scss';

const shuffleQuestions = (items) => [...items].sort(() => Math.random() - 0.5);

const getQuestionKey = (question) => `${question.question}::${question.answer}`;

const Main = ({ currentLesson, onLessonFinished }) => {

    const lessonQuestions = questions[currentLesson] || [];

    const [activeQuestions, setActiveQuestions] = useState(() =>
        shuffleQuestions(lessonQuestions)
    );
    const failedQuestionsRef = useRef([]);
    const [mistakes, setMistakes] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [finishResult, setFinishResult] = useState(null);
    const [repeatRound, setRepeatRound] = useState(0);

    const currentQuestion = activeQuestions[currentIndex];

    useEffect(() => {
        setActiveQuestions(shuffleQuestions(lessonQuestions));
        failedQuestionsRef.current = [];
        setCurrentIndex(0);
        setMistakes(0);
        setIsFinished(false);
        setFinishResult(null);
        setRepeatRound(0);
    }, [currentLesson]);

    const handleMistake = () => {
        setMistakes(prev => prev + 1);

        if (!currentQuestion) return;

        const questionKey = getQuestionKey(currentQuestion);
        const alreadyAdded = failedQuestionsRef.current.some(
            question => getQuestionKey(question) === questionKey
        );

        if (!alreadyAdded) {
            failedQuestionsRef.current = [
                ...failedQuestionsRef.current,
                currentQuestion
            ];
        }
    };

    const handleNext = () => {
        if (currentIndex < activeQuestions.length - 1) {
            setCurrentIndex(prev => prev + 1);
            return;
        }

        if (failedQuestionsRef.current.length > 0) {
            setActiveQuestions(shuffleQuestions(failedQuestionsRef.current));
            failedQuestionsRef.current = [];
            setCurrentIndex(0);
            setRepeatRound(prev => prev + 1);
            return;
        }

        const result = onLessonFinished?.({
            lesson: currentLesson,
            mistakes,
            total: lessonQuestions.length
        });

        setFinishResult(result);
        setIsFinished(true);
    };

    if (!activeQuestions.length) {
        return (
            <main className="main">
                <div className="result">
                    <h2>No questions in this lesson</h2>
                </div>
            </main>
        );
    }

    if (isFinished) {
        return (
            <div className="result">
                <h2>Lesson finished</h2>

                <p>Total questions: {lessonQuestions.length}</p>
                <p>Mistakes: {mistakes}</p>
                {finishResult && (
                    <p>
                        Saved result: {finishResult.mistakes} mistakes
                    </p>
                )}

                <p>
                    Score: {Math.max(lessonQuestions.length - mistakes, 0)} /
                    {lessonQuestions.length}
                </p>
            </div>
        );
    }

    return (
        <main className="main">

            <div className="main__progress">
                <ProgressBar
                    current={currentIndex + 1}
                    total={activeQuestions.length}
                />
                {repeatRound > 0 && (
                    <p className="main__repeat">
                        Repeat difficult phrases
                    </p>
                )}
            </div>

            <div>
                {currentQuestion && (
                    <Card key={`${repeatRound}-${currentIndex}`}
                        question={currentQuestion}
                        onNext={handleNext}
                        addMistake={handleMistake}
                    />
                )}
            </div>

        </main>
    );
};

export default Main;

import questions from "../../data/questions.json";
import "./Statistics.scss";

const Statistics = ({ currentLesson, lessonStats = {} }) => {
  const lessonQuestions = questions[currentLesson] || [];
  const totalLessons = Object.keys(questions).length;
  const totalQuestions = Object.values(questions).reduce(
    (sum, lesson) => sum + lesson.length,
    0
  );
  const completedLessons = Object.keys(lessonStats).length;
  const currentLessonStats = lessonStats[currentLesson];
  const lessonRows = Object.keys(questions)
    .map((lesson) => ({
      lesson,
      total: questions[lesson].length,
      mistakes: lessonStats[lesson]?.mistakes,
      completedAt: lessonStats[lesson]?.completedAt
    }))
    .sort((a, b) => {
      if (a.mistakes === undefined) return 1;
      if (b.mistakes === undefined) return -1;
      return b.mistakes - a.mistakes;
    });

  return (
    <main className="statistics">
      <section className="statistics__panel">
        <p className="statistics__eyebrow">Statistics</p>
        <h2>{currentLesson.replace("lesson", "Lesson ")}</h2>
        <div className="statistics__grid">
          <div className="statistics__item">
            <span>Questions in lesson</span>
            <strong>{lessonQuestions.length}</strong>
          </div>
          <div className="statistics__item">
            <span>Last mistakes here</span>
            <strong>{currentLessonStats?.mistakes ?? "-"}</strong>
          </div>
          <div className="statistics__item">
            <span>Completed lessons</span>
            <strong>{completedLessons} / {totalLessons}</strong>
          </div>
        </div>
        <div className="statistics__summary">
          <span>Total questions in app</span>
          <strong>{totalQuestions}</strong>
        </div>
        <div className="statistics__table">
          {lessonRows.map((row) => (
            <div
              className={`statistics__row ${row.lesson === currentLesson ? "statistics__row--active" : ""}`}
              key={row.lesson}
            >
              <div>
                <strong>{row.lesson.replace("lesson", "Lesson ")}</strong>
                <span>{row.total} questions</span>
              </div>
              <div className="statistics__mistakes">
                {row.mistakes === undefined ? "Not passed" : `${row.mistakes} mistakes`}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Statistics;

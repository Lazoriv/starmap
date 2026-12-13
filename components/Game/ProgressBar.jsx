const ProgressBar = ({ current, total }) => {

  const progress = total ? (current / total) * 100 : 0;

  return (
    <div className="progress">

      <div className="progress__info">
        {current} / {total}
      </div>

      <div className="progress__track">
        <div
          className="progress__bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

    </div>
  );
};

export default ProgressBar;
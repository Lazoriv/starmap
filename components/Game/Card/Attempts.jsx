const Attempts = ({ attempts, max = 5 }) => {

  if (attempts === 0 || attempts >= max) return null;

  return (
    <p className="card__attempts">
      Attempts left: {max - attempts}
    </p>
  );
};

export default Attempts;
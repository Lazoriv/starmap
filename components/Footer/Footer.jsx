import './Footer.scss';

const Footer = ({ currentView = "game", onChangeView, setCurrentView }) => {
  const changeView = typeof onChangeView === "function"
    ? onChangeView
    : setCurrentView;

  const items = [
    { value: "game", label: "Practice", icon: "P" },
    { value: "profile", label: "My cabinet", icon: "M" },
    { value: "statistics", label: "Statistics", icon: "S" }
  ];

  return (
    <footer className="footer">
      <nav className="footer__container" aria-label="Main navigation">
        <ul className="footer__list">
          {items.map((item) => (
            <li className="footer__item" key={item.value}>
              <button
                type="button"
                className={`footer__button ${currentView === item.value ? "footer__button--active" : ""}`}
                onClick={() => {
                  if (typeof changeView === "function") {
                    changeView(item.value);
                  }
                }}
                aria-current={currentView === item.value ? "page" : undefined}
              >
                <span className="footer__icon" aria-hidden="true">{item.icon}</span>
                <span className="footer__label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
};

export default Footer;

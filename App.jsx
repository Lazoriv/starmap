import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.scss";

const signs = [
  { name: "Овен", dates: "21 березня — 19 квітня", symbol: "♈", element: "Вогонь", note: "Сміливий початок і рішучість" },
  { name: "Телець", dates: "20 квітня — 20 травня", symbol: "♉", element: "Земля", note: "Спокій, витримка та турбота про своє" },
  { name: "Близнюки", dates: "21 травня — 20 червня", symbol: "♊", element: "Повітря", note: "Цікавість, легкість і нові знайомства" },
  { name: "Рак", dates: "21 червня — 22 липня", symbol: "♋", element: "Вода", note: "Інтуїція та тепло близького кола" },
  { name: "Лев", dates: "23 липня — 22 серпня", symbol: "♌", element: "Вогонь", note: "Творчий вогонь і щедрість" },
  { name: "Діва", dates: "23 серпня — 22 вересня", symbol: "♍", element: "Земля", note: "Уважність до деталей і корисні звички" },
  { name: "Терези", dates: "23 вересня — 22 жовтня", symbol: "♎", element: "Повітря", note: "Рівновага, краса та чесний діалог" },
  { name: "Скорпіон", dates: "23 жовтня — 21 листопада", symbol: "♏", element: "Вода", note: "Глибина почуттів і внутрішня сила" },
  { name: "Стрілець", dates: "22 листопада — 21 грудня", symbol: "♐", element: "Вогонь", note: "Оптимізм і прагнення відкривати нове" },
  { name: "Козоріг", dates: "22 грудня — 19 січня", symbol: "♑", element: "Земля", note: "Терпіння, план і маленькі кроки" },
  { name: "Водолій", dates: "20 січня — 18 лютого", symbol: "♒", element: "Повітря", note: "Незвичні ідеї та щирість із собою" },
  { name: "Риби", dates: "19 лютого — 20 березня", symbol: "♓", element: "Вода", note: "Уява, співчуття і час для відпочинку" },
];

const forecasts = {
  "Овен": "Сьогодні добре почати з того, що давно відкладалося. Зроби паузу перед важливою відповіддю — спокій допоможе побачити найкращий шлях.",
  "Телець": "День пасує для простих радощів і завершення справ. Не поспішай погоджуватися на все одразу: власний темп теж має значення.",
  "Близнюки": "Нова розмова може підкинути цікаву ідею. Запиши її, навіть якщо поки не знаєш, як втілити.",
  "Рак": "Прислухайся до настрою й залиш трохи часу для себе. Тепла розмова з близькою людиною додасть сил.",
  "Лев": "Твоя творчість сьогодні помітна. Поділися задумом, але не забувай дати іншим простір висловитися.",
  "Діва": "Невеликий порядок у планах звільнить місце для чогось приємного. Зосередься на одній справі за раз.",
  "Терези": "Вдалий день для пошуку балансу й відвертого діалогу. Не мусиш мати готову відповідь на все негайно.",
  "Скорпіон": "Зверни увагу на те, що справді важливо саме тобі. Тиха зосередженість допоможе розібратися із заплутаним питанням.",
  "Стрілець": "Цікавість веде до нових відкриттів. Заплануй щось невелике й надихаюче — прогулянку, книжку чи новий маршрут.",
  "Козоріг": "Послідовність принесе більше користі, ніж поспіх. Відзнач маленький прогрес і не вимагай від себе неможливого.",
  "Водолій": "Свіжий погляд допоможе знайти нестандартне рішення. Перевір ідею на практиці маленьким кроком.",
  "Риби": "Уява підкаже гарний напрям, а відпочинок допоможе його почути. Залиш у розкладі трохи вільного місця.",
};

const pages = ["Головна", "Гороскопи", "Знаки зодіаку", "Нумерологія"];

function App() {
  const [page, setPage] = useState("Головна");
  const [sign, setSign] = useState("Телець");
  const [date, setDate] = useState("");
  const [number, setNumber] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentSign = signs.find((item) => item.name === sign);

  const changePage = (next) => {
    setPage(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const calculateNumber = (event) => {
    event.preventDefault();
    if (!date) return;
    const digits = date.replaceAll("-", "");
    let total = digits.split("").reduce((sum, digit) => sum + Number(digit), 0);
    while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
      total = String(total).split("").reduce((sum, digit) => sum + Number(digit), 0);
    }
    setNumber(total);
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <button className="brand" onClick={() => changePage("Головна")} aria-label="На головну"><span className="brand-mark">✳</span> зоряна карта</button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Відкрити меню">{menuOpen ? "×" : "☰"}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Головна навігація">
          {pages.map((item) => <button key={item} className={page === item ? "nav-link active" : "nav-link"} onClick={() => changePage(item)}>{item}</button>)}
        </nav>
        <button className="top-cta" onClick={() => changePage("Гороскопи")}>Мій прогноз <span>↗</span></button>
      </header>

      <main>
        {page === "Головна" && <>
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> ТВОЯ МАПА СЕНСІВ</div>
              <h1>Зазирни у<br />свій <em>зоряний</em><br />простір</h1>
              <p className="hero-description">Астрологія як спосіб краще почути себе. М’які підказки для щоденних рішень — без фатальних прогнозів.</p>
              <div className="hero-actions"><button className="button button-primary" onClick={() => changePage("Гороскопи")}>Читати гороскоп <span>↗</span></button><button className="text-button" onClick={() => changePage("Знаки зодіаку")}>Дослідити знаки <span>→</span></button></div>
              <div className="hero-note"><span className="note-star">✦</span><span>«Зірки схиляють,<br />але не зобов’язують»</span><span className="note-author">— вільна воля завжди з тобою</span></div>
            </div>
            <div className="cosmos" aria-label="Ілюстрація зоряного неба">
              <div className="cosmos-halo halo-one"/><div className="cosmos-halo halo-two"/><div className="constellation constellation-a">✧</div><div className="constellation constellation-b">✦</div><div className="constellation constellation-c">·</div><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="moon"><span/></div><div className="orbit-dot dot-one"/><div className="orbit-dot dot-two"/><div className="orbit-dot dot-three"/><div className="cosmos-caption">МІСЯЦЬ У ТВОЄМУ ТЕМПІ<br/><b>повний цикл · 29,5 днів</b></div>
            </div>
            <div className="hero-index"><span>01</span> / 04</div>
          </section>
          <section className="feature-strip"><div><span className="feature-icon">☾</span><span><b>Гороскопи</b><small>Підказки на щодень</small></span></div><div><span className="feature-icon">✧</span><span><b>12 знаків</b><small>Дізнайся про свій</small></span></div><div><span className="feature-icon">№</span><span><b>Нумерологія</b><small>Твій шлях у числах</small></span></div><p>Зірки підказують.<br/><em>Вибір завжди за тобою.</em></p></section>
          <section className="section-preview"><div><div className="eyebrow">НАВІГАЦІЯ ПО ЗОРЯХ</div><h2>Почни з того,<br/>що <em>цікаво тобі</em></h2></div><div className="preview-grid">{[{icon:"☼",title:"Гороскопи",desc:"Невеликі орієнтири на день, тиждень і місяць.",page:"Гороскопи"},{icon:"♎",title:"Знаки зодіаку",desc:"Стихії, риси та дати всіх дванадцяти знаків.",page:"Знаки зодіаку"},{icon:"✳",title:"Нумерологія",desc:"Порахуй число життєвого шляху за датою.",page:"Нумерологія"}].map(card=><button className="preview-card" key={card.title} onClick={()=>changePage(card.page)}><span className="preview-icon">{card.icon}</span><b>{card.title}</b><small>{card.desc}</small><span className="card-arrow">↗</span></button>)}</div></section>
        </>}

        {page === "Гороскопи" && <section className="inner-page"><div className="eyebrow"><span className="eyebrow-line"/> ЩОДЕННІ ОРІЄНТИРИ</div><h1 className="inner-title">Твій прогноз<br/><em>на сьогодні</em></h1><p className="inner-lead">Обери знак і прочитай м’яку підказку на день. Сприймай її як привід замислитися, а не як передбачення.</p><div className="horoscope-layout"><div className="sign-picker"><label htmlFor="sign-select">ОБЕРИ СВІЙ ЗНАК</label><select id="sign-select" value={sign} onChange={(e)=>setSign(e.target.value)}>{signs.map((item)=><option key={item.name}>{item.name}</option>)}</select><div className="picker-symbol">{currentSign.symbol}</div><span className="picker-dates">{currentSign.dates}</span></div><article className="forecast-card"><div className="forecast-meta">{currentSign.element} · ПРОГНОЗ НА ДЕНЬ</div><h2>{currentSign.name}<span>{currentSign.symbol}</span></h2><p>{forecasts[sign]}</p><div className="forecast-tip"><span>✦</span> Твоя інтуїція та вибір важливіші за будь-який прогноз.</div></article></div></section>}

        {page === "Знаки зодіаку" && <section className="inner-page"><div className="eyebrow"><span className="eyebrow-line"/> МАПА НЕБА</div><h1 className="inner-title">Дванадцять характерів,<br/><em>без ярликів</em></h1><p className="inner-lead">Знак зодіаку пов’язаний із датою народження та стихією. Обирай картку, щоб знайти короткий опис.</p><div className="zodiac-grid">{signs.map((item)=><button key={item.name} className={sign===item.name?"zodiac-card selected":"zodiac-card"} onClick={()=>setSign(item.name)}><span className="zodiac-symbol">{item.symbol}</span><span className="zodiac-name">{item.name}</span><span className="zodiac-dates">{item.dates}</span><span className="zodiac-element">{item.element}</span>{sign===item.name&&<span className="zodiac-note">{item.note}</span>}</button>)}</div><p className="disclaimer">Астрологічні описи — це розважальний та культурний контент, а не наукова оцінка особистості.</p></section>}

        {page === "Нумерологія" && <section className="inner-page numerology-page"><div className="eyebrow"><span className="eyebrow-line"/> МОВА ЧИСЕЛ</div><h1 className="inner-title">Знайди своє<br/><em>число шляху</em></h1><p className="inner-lead">У нумерології цифри дати народження зводять до одного числа. Введи дату, щоб побачити приклад розрахунку.</p><div className="number-layout"><form className="number-form" onSubmit={calculateNumber}><label htmlFor="birth-date">ТВОЯ ДАТА НАРОДЖЕННЯ</label><input id="birth-date" type="date" value={date} onChange={(e)=>{setDate(e.target.value);setNumber(null)}} required/><button className="button button-primary" type="submit">Розрахувати <span>↗</span></button><small>Дані залишаються у твоєму браузері й нікуди не надсилаються.</small></form><div className="number-result">{number ? <><div className="result-number">{number}</div><div className="eyebrow">ТВОЄ ЧИСЛО ШЛЯХУ</div><h2>{number===1?"Ініціатива":number===2?"Співпраця":number===3?"Самовираження":number===4?"Стабільність":number===5?"Свобода":number===6?"Турбота":number===7?"Пізнання":number===8?"Рішучість":number===9?"Мудрість":"Майстерність"}</h2><p>{number===1?"Число початку та самостійності. Воно нагадує довіряти власним ідеям і сміливо робити перший крок.":number===2?"Число чуйності та взаємодії. Воно нагадує шукати рівновагу між власними потребами й потребами інших.":number===3?"Число творчості та спілкування. Воно запрошує знаходити свій голос і ділитися ним.":number===4?"Число опори та послідовності. Воно нагадує, що великі справи будуються з малих кроків.":number===5?"Число змін і цікавості. Воно заохочує пробувати нове, залишаючи місце для відповідального вибору.":number===6?"Число турботи й гармонії. Воно нагадує включити у коло турботи також і себе.":number===7?"Число спостереження й пізнання. Воно запрошує ставити запитання та знаходити час на тишу.":number===8?"Число цілеспрямованості. Воно нагадує спрямовувати амбіції на те, що має для тебе сенс.":number===9?"Число співчуття та широкого погляду. Воно заохочує ділитися досвідом і відпускати зайве.":"Майстер-число, якому приписують сильну інтуїцію та здатність втілювати великі задуми."}</p><small>Нумерологія — символічна традиція, а не науковий метод.</small></> : <div className="empty-result"><span>✧</span><h2>Число з’явиться тут</h2><p>Введи дату народження — і побачиш приклад підрахунку та його символічне тлумачення.</p></div>}</div></div></section>}
      </main>

      <footer className="footer"><button className="brand" onClick={()=>changePage("Головна")}><span className="brand-mark">✳</span> зоряна карта</button><span>Демо-проєкт · контент для натхнення</span><button className="footer-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>На початок ↑</button></footer>
    </div>
  );
}

const root = document.querySelector("#root") || document.querySelector(".wrapper");
ReactDOM.createRoot(root).render(<React.StrictMode><App /></React.StrictMode>);

import React, { useEffect, useRef, useState } from 'react';
import portrait from './assets/haarits.png';
import aboutPhoto from './assets/aboutMe.png';
import itProjectImage from './assets/it.png';
import englishProjectImage from './assets/english.png';
import {
  Home, UserRound, Folder, BookOpen, Mail, Sun, Moon, ArrowRight,
  ArrowDown, Figma, Github, Instagram, MessageCircle, Send, Youtube, Code2,
  Layers3, ChartNoAxesColumnIncreasing, Quote, Clock3, MapPin,
  ChevronLeft, ChevronRight, Sparkles
} from 'lucide-react';

const jakartaDateParts = (date) => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(date);
  return Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
};

function ClockCalendar() {
  const [now, setNow] = useState(() => new Date());
  const [displayMonth, setDisplayMonth] = useState(() => {
    const { year, month } = jakartaDateParts(new Date());
    return new Date(Date.UTC(year, month - 1, 1));
  });
  const { year: todayYear, month: todayMonth, day: todayDay } = jakartaDateParts(now);
  const monthYear = displayMonth.getUTCFullYear();
  const monthIndex = displayMonth.getUTCMonth();
  const firstWeekday = new Date(Date.UTC(monthYear, monthIndex, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(monthYear, monthIndex + 1, 0)).getUTCDate();
  const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const monthLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(displayMonth);
  const clockLabel = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).format(now);
  const fullDateLabel = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const moveMonth = (amount) => {
    setDisplayMonth((current) => new Date(Date.UTC(
      current.getUTCFullYear(),
      current.getUTCMonth() + amount,
      1,
    )));
  };

  return (
    <section className="clock-calendar-card neumorph" aria-label="Local time and calendar">
      <div className="clock-panel">
        <div className="clock-heading">
          <span className="clock-icon"><Clock3 size={27}/></span>
          <span className="clock-label">LOCAL TIME</span>
          <span className="live-badge"><i/>LIVE</span>
        </div>
        <time className="digital-clock" dateTime={now.toISOString()}>{clockLabel}</time>
        <time className="full-date" dateTime={now.toISOString()}>{fullDateLabel}</time>
        <span className="timezone-badge"><MapPin size={17}/>GMT +7 · Indonesia</span>
      </div>
      <div className="calendar-panel">
        <div className="calendar-heading">
          <button type="button" aria-label="Previous month" onClick={() => moveMonth(-1)}><ChevronLeft size={20}/></button>
          <h2>{monthLabel}</h2>
          <button type="button" aria-label="Next month" onClick={() => moveMonth(1)}><ChevronRight size={20}/></button>
        </div>
        <div className="calendar-grid" role="grid" aria-label={monthLabel}>
          {[
            { initial: 'S', name: 'Sunday' },
            { initial: 'M', name: 'Monday' },
            { initial: 'T', name: 'Tuesday' },
            { initial: 'W', name: 'Wednesday' },
            { initial: 'T', name: 'Thursday' },
            { initial: 'F', name: 'Friday' },
            { initial: 'S', name: 'Saturday' },
          ].map(({ initial, name }) => (
            <span className={`calendar-weekday${name === 'Sunday' ? ' sunday' : ''}`} role="columnheader" aria-label={name} key={name}>{initial}</span>
          ))}
          {Array.from({ length: cellCount }, (_, index) => {
            const date = new Date(Date.UTC(monthYear, monthIndex, index - firstWeekday + 1));
            const isCurrentMonth = date.getUTCMonth() === monthIndex;
            const isToday = isCurrentMonth
              && monthYear === todayYear
              && monthIndex + 1 === todayMonth
              && date.getUTCDate() === todayDay;

            return (
              <span
                className={`calendar-day${index % 7 === 0 ? ' sunday' : ''}${isCurrentMonth ? '' : ' outside-month'}${isToday ? ' today' : ''}`}
                role="gridcell"
                aria-current={isToday ? 'date' : undefined}
                key={date.toISOString()}
              >
                {date.getUTCDate()}
              </span>
            );
          })}
        </div>
      </div>
      <div className="clock-footer"><i/><span>KEEP GOING, CREATE BETTER</span><Sparkles size={17}/></div>
    </section>
  );
}

const skills = [
  { label: 'HTML', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML', icon: <span className="skill-letters">HTML</span> },
  { label: 'CSS', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS', icon: <span className="skill-letters">CSS</span> },
  { label: 'JS', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', icon: <span className="skill-letters">JS</span> },
  { label: 'Figma', href: 'https://www.figma.com/', icon: <Figma /> },
  { label: 'GitHub', href: 'https://github.com/HaaritsAlmubarok', icon: <Github /> },
];

function App() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [isLoaderVisible, setIsLoaderVisible] = useState(true);
  const [isLoaderExiting, setIsLoaderExiting] = useState(false);
  const aboutDialogRef = useRef(null);
  const projectDialogRef = useRef(null);
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setIsLoaderExiting(true), 2150);
    const removeTimer = window.setTimeout(() => setIsLoaderVisible(false), 2600);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    [
      [aboutDialogRef.current, isAboutOpen],
      [projectDialogRef.current, isProjectOpen],
    ].forEach(([dialog, isOpen]) => {
      if (isOpen && dialog && !dialog.open) {
        dialog.showModal();
      } else if (!isOpen && dialog?.open) {
        dialog.close();
      }
    });
  }, [isAboutOpen, isProjectOpen]);

  return (
    <>
    {isLoaderVisible && (
      <div
        className={`site-loader${isLoaderExiting ? ' site-loader--exit' : ''}`}
        role="status"
        aria-label="Loading portfolio"
      >
        <div className="loader-content">
          <div className="loader-mark" aria-hidden="true">
            <span className="loader-orbit loader-orbit--one" />
            <span className="loader-orbit loader-orbit--two" />
            <span className="loader-logo">
              <i/><i/><i/><i/><i/><i/><i/><i/><i/>
            </span>
          </div>
          <p className="loader-kicker">HAARITS <span>·</span> PORTFOLIO</p>
          <h2 className="loader-title">Creating <span>with purpose.</span></h2>
          <p className="loader-caption">LOADING EXPERIENCE</p>
          <div className="loader-track" aria-hidden="true"><span /></div>
        </div>
      </div>
    )}
    <main className="page-shell">
      <header className="topbar">
        <a className="brand neumorph" href="#home" aria-label="Portfolio home">
          <span className="dot-grid"><i/><i/><i/><i/><i/><i/><i/><i/><i/></span>
          <span><b>PORTFOLIO</b><small>PERSONAL WEBSITE</small></span>
        </a>
        <nav className="nav neumorph" aria-label="Main navigation">
          <a className="nav-home active" href="#home"><Home size={18}/></a>
          <a href="#about"><UserRound size={17}/>About</a>
          <a href="#projects"><Folder size={18}/>Projects</a>
          <a href="#experience"><BookOpen size={17}/>Experience</a>
          <a href="#contact"><Mail size={17}/>Contact</a>
        </nav>
        <button
          className="theme-button neumorph"
          type="button"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          aria-pressed={theme === 'dark'}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? <Moon size={20}/> : <Sun size={20}/>}
        </button>
      </header>

      <section className="hero-grid" id="home">
        <div className="intro">
          <span className="eyebrow neumorph">HELLO, I'M</span>
          <h1>HAARITS<br/>ABDUR ROHMAN<br/>AL MUBAROK</h1>
          <p className="role">UI/UX DESIGNER <b>×</b> FRONT-END DEVELOPER</p>
          <span className="short-line" />
          <p className="intro-copy">I craft digital experiences<br/>that are clean, minimal, and<br/>focused on people.</p>
          <div className="hero-actions">
            <a className="primary-action neumorph" href="#projects">Explore My Projects <span><ArrowRight size={18}/></span></a>
            <a className="round-action neumorph" href="#about" aria-label="Scroll to about"><ArrowDown size={20}/></a>
          </div>
        </div>

        <div className="portrait-area" aria-label="Profile portrait">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="portrait-frame neumorph">
            <img className="portrait-photo" src={portrait} alt="Haarits Abdur Rohman Al Mubarok" />
          </div>
          <span className="orbit-dot dot-top" />
          <span className="orbit-dot dot-left" />
          <span className="orbit-dot dot-right" />
        </div>

        <ClockCalendar />

        <div className="right-stack">
          <article className="info-card neumorph" id="about">
            <div className="card-heading"><UserRound/><b>ABOUT ME</b><span>01</span></div>
            <p>A little bit about myself<br/>and my background.</p>
            <button className="about-trigger" type="button" aria-haspopup="dialog" onClick={() => setIsAboutOpen(true)}>
              Learn More <ArrowRight size={15}/>
            </button>
          </article>
          <article className="info-card skills-card neumorph">
            <div className="card-heading"><Code2/><b>SKILLS</b><span>02</span></div>
            <div className="skill-list">{skills.map((skill) => <a className="skill-item" key={skill.label} href={skill.href} target="_blank" rel="noopener noreferrer" aria-label={`${skill.label} (opens in a new tab)`} title={skill.label}>{skill.icon}</a>)}</div>
          </article>
          <article className="info-card project-card neumorph" id="projects">
            <div className="card-heading"><Folder/><b>PROJECTS</b><span>03</span></div>
            <div className="project-content">
              <div className="project-thumb"><div className="thumb-window"><i/><i/><i/></div><div className="thumb-panel"/></div>
              <div><b>Creative Dashboard</b><p>A modern dashboard<br/>with neumorphic style.</p><button className="project-trigger" type="button" aria-haspopup="dialog" onClick={() => setIsProjectOpen(true)}>View Project <ArrowRight size={14}/></button></div>
            </div>
          </article>
          <article className="info-card contact-card neumorph" id="contact">
            <div className="card-heading"><Mail/><b>CONTACT</b><span>04</span></div>
            <p>Let's work together!<br/><a href="mailto:haaritsalmubarok8@gmail.com">haaritsalmubarok8@gmail.com</a></p>
            <a className="contact-arrow" href="mailto:haaritsalmubarok8@gmail.com" aria-label="Send email"><ArrowRight/></a>
          </article>
        </div>

        <article className="quote-card neumorph">
          <Quote size={34} />
          <div><p>Keep going, create better,<br/>and never stop learning.</p><small>— Rits_029</small></div>
        </article>

        <section className="stats-card neumorph" id="experience">
          <div><BookOpen/><strong>1+</strong><span>Years Experience</span></div>
          <div><Layers3/><strong>15+</strong><span>Projects Completed</span></div>
          <div><ChartNoAxesColumnIncreasing/><strong>100%</strong><span>Client Satisfaction</span></div>
        </section>

        <div className="social-card neumorph">
          <a href="https://wa.me/085706833688" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
            <span className="whatsapp-icon"><MessageCircle/><span>WA</span></span>
          </a>

          <a href="https://www.instagram.com/rits_029" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><Instagram/>
          </a>

          <a href="https://t.me/rits_029" target="_blank" rel="noopener noreferrer" aria-label="Telegram" title="Telegram"><Send/>
          </a>
          
          <a href="https://www.youtube.com/@HaaritsAlMubarok" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube"><Youtube/>
          </a>
        </div>
      </section>
      <footer>DESIGNED WITH CARE <span>•</span> BUILT FOR THE WEB</footer>
      <dialog
        ref={aboutDialogRef}
        className="about-modal"
        aria-labelledby="about-modal-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsAboutOpen(false);
        }}
        onClose={() => setIsAboutOpen(false)}
      >
        <button className="modal-close" type="button" aria-label="Close About Me" onClick={() => setIsAboutOpen(false)}>
          <span aria-hidden="true">&times;</span>
        </button>
        <img className="about-photo" src={aboutPhoto} alt="Haarits enjoying a hike in the mountains" />
        <div className="about-copy">
          <span className="modal-eyebrow">GET TO KNOW ME</span>
          <h2 id="about-modal-title">About Me</h2>
          <p className="modal-role">UI/UX Designer <span>×</span> Front-End Developer</p>
          <div className="modal-divider" />
          <p>
            Hi, I’m Haarits Abdur Rohman Al Mubarok. I enjoy creating digital
            experiences that feel clear, thoughtful, and easy to use.
          </p>
          <p>
            I work across interface design and front-end development, turning
            ideas into clean, responsive websites with a focus on people.
          </p>
          <h3>What I do</h3>
          <ul>
            <li>Design user-friendly interfaces and digital experiences.</li>
            <li>Build responsive websites with HTML, CSS, and JavaScript.</li>
            <li>Bring designs to life with attention to detail.</li>
          </ul>
        </div>
      </dialog>
      <dialog
        ref={projectDialogRef}
        className="about-modal project-modal"
        aria-labelledby="project-modal-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsProjectOpen(false);
        }}
        onClose={() => setIsProjectOpen(false)}
      >
        <button className="modal-close" type="button" aria-label="Close project choices" onClick={() => setIsProjectOpen(false)}>
          <span aria-hidden="true">&times;</span>
        </button>
        <span className="modal-eyebrow">CHOOSE A CATEGORY</span>
        <h2 id="project-modal-title">Explore Projects</h2>
        <div className="project-options">
          <a
            className="project-language-option"
            href="https://my-habitflow-app.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open IT projects in a new tab"
          >
            <img src={itProjectImage} alt="IT projects" />
            <span>IT</span>
          </a>
          <a
            className="project-language-option"
            href="https://drive.google.com/drive/folders/15JoxCstUTcd_VnnKvaQ0dg0u8em89ARE?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open English projects in a new tab"
          >
            <img src={englishProjectImage} alt="English projects" />
            <span>English</span>
          </a>
        </div>
      </dialog>
    </main>
    </>
  );
}

export default App;

import Link from "next/link";
import styles from "./page.module.css";

const principles = [
  {
    number: "01",
    title: "Learn with structure",
    copy: "Follow clear, bite-sized lessons designed to build understanding one step at a time.",
    icon: "↗",
  },
  {
    number: "02",
    title: "Practice safely",
    copy: "Build practical skills in controlled learning environments, not on real-world targets.",
    icon: "⌘",
  },
  {
    number: "03",
    title: "See your progress",
    copy: "Keep your courses, milestones, and achievements together in your own learning space.",
    icon: "◎",
  },
];

export default function Home() {
  return (
    <main className={styles.site}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="ROOTFORGE home">
          <span className={styles.brandMark} aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <path d="M9 31V9h13a8 8 0 0 1 1.7 15.8L31 31M9 20h13" />
              <path d="M30 8v8m-4-4h8" />
            </svg>
          </span>
          <span>ROOT<span className={styles.brandAccent}>FORGE</span></span>
        </Link>
        <nav className={styles.navigation} aria-label="Main navigation">
          <a href="#courses">Explore</a>
          <a href="#paths">Learning paths</a>
          <a href="#about">About</a>
        </nav>
        <a className={styles.loginLink} href="#courses">Browse courses <span aria-hidden="true">↗</span></a>
      </header>

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span /> LEARN. EXPLORE. SECURE.</p>
          <h1 id="hero-title">Build the skills<br />to <span>secure</span> what&apos;s next.</h1>
          <p className={styles.heroDescription}>
            A hands-on learning home for curious minds. Grow your cybersecurity
            skills with structured courses, guided practice, and progress that
            moves at your pace.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#courses">Explore courses <span aria-hidden="true">→</span></a>
            <a className={styles.secondaryButton} href="#how-it-works"><span className={styles.playIcon} aria-hidden="true">▶</span> See how it works</a>
          </div>
          <div className={styles.heroFootnote}>
            <span className={styles.avatarStack} aria-hidden="true"><i>R</i><i>F</i><i>+</i></span>
            <span>Learn at your pace. Practice responsibly.</span>
          </div>
        </div>

        <div className={styles.heroVisual} role="img" aria-label="Illustration of a ROOTFORGE learning workspace">
          <div className={styles.visualGlow} />
          <div className={`${styles.orbit} ${styles.orbitOne}`} />
          <div className={`${styles.orbit} ${styles.orbitTwo}`} />
          <div className={styles.visualLabel}><span /> YOUR LEARNING SPACE</div>
          <div className={styles.terminalCard}>
            <div className={styles.terminalTop}>
              <span className={styles.terminalDots}><i /><i /><i /></span>
              <span>rootforge / workspace</span>
              <span className={styles.terminalLock}>● SECURE</span>
            </div>
            <div className={styles.terminalBody}>
              <p className={styles.terminalMuted}>WELCOME TO YOUR NEXT CHAPTER</p>
              <p className={styles.terminalCommand}><span>rf</span> <b>~</b> explore --learn</p>
              <div className={styles.terminalRule} />
              <div className={styles.terminalPrompt}>
                <span className={styles.promptIcon}>✳</span>
                <div><b>Your journey starts here.</b><small>Choose a course to begin learning.</small></div>
                <span className={styles.promptArrow}>↗</span>
              </div>
            </div>
          </div>
          <div className={styles.floatTag}><span className={styles.tagIcon}>⌁</span><span><b>Practice with purpose</b><small>Safe, guided learning</small></span></div>
          <div className={styles.visualIndex}>01 <span>—</span> YOUR JOURNEY</div>
        </div>
      </section>

      <div className={styles.trustBar} aria-label="Platform values">
        <span>BUILT FOR THE CURIOUS</span><i />
        <span>MADE FOR REAL PROGRESS</span><i />
        <span>ROOTED IN RESPONSIBILITY</span>
      </div>

      <section className={styles.section} id="courses" aria-labelledby="courses-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.sectionKicker}>YOUR NEXT CHALLENGE STARTS HERE</p>
            <h2 id="courses-title">Explore the course library<span>.</span></h2>
          </div>
          <p className={styles.sectionIntro}>Learn the way that works for you, with original lessons created for ROOTFORGE.</p>
        </div>
        <div className={styles.emptyState}>
          <span className={styles.emptyGlyph} aria-hidden="true">⌘</span>
          <div>
            <h3>Your course library is getting ready.</h3>
            <p>Courses will appear here when they are added by the ROOTFORGE team. No sample course content has been added.</p>
          </div>
          <span className={styles.emptyStatus}><i /> CONTENT IN PROGRESS</span>
        </div>
      </section>

      <section className={styles.pathSection} id="paths" aria-labelledby="paths-title">
        <div className={styles.pathIntro}>
          <p className={styles.sectionKicker}>A CLEAR WAY FORWARD</p>
          <h2 id="paths-title">Small steps.<br /><span>Stronger skills.</span></h2>
          <p>Learning paths will connect courses into a guided progression, so you can see where you are and what comes next.</p>
          <a href="#courses" className={styles.textLink}>Browse the library <span aria-hidden="true">→</span></a>
        </div>
        <div className={styles.pathMap} aria-label="Learning path feature preview">
          <div className={styles.pathLine} />
          <div className={`${styles.pathNode} ${styles.pathNodeActive}`}><span>01</span><div><b>Build your foundation</b><small>Start with the essentials</small></div><i>✳</i></div>
          <div className={styles.pathNode}><span>02</span><div><b>Practice new skills</b><small>Learn by doing</small></div><i>⌁</i></div>
          <div className={styles.pathNode}><span>03</span><div><b>Keep moving forward</b><small>Your next stage awaits</small></div><i>↗</i></div>
          <p className={styles.pathNote}>PATH PREVIEW · COURSE CONTENT COMING LATER</p>
        </div>
      </section>

      <section className={styles.section} id="how-it-works" aria-labelledby="how-title">
        <div className={styles.sectionHeading}>
          <div><p className={styles.sectionKicker}>THE ROOTFORGE APPROACH</p><h2 id="how-title">Learn more than commands<span>.</span></h2></div>
          <p className={styles.sectionIntro}>Build good judgment alongside technical skills. Every step is designed for safe, responsible practice.</p>
        </div>
        <div className={styles.principleGrid}>
          {principles.map((principle) => (
            <article className={styles.principleCard} key={principle.number}>
              <div className={styles.principleTop}><span>{principle.number} / 03</span><b aria-hidden="true">{principle.icon}</b></div>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className={styles.footer} id="about">
        <Link className={styles.brand} href="/" aria-label="ROOTFORGE home">
          <span className={styles.brandMark} aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M9 31V9h13a8 8 0 0 1 1.7 15.8L31 31M9 20h13" /><path d="M30 8v8m-4-4h8" /></svg></span>
          <span>ROOT<span className={styles.brandAccent}>FORGE</span></span>
        </Link>
        <p>Learn. Explore. Secure.</p>
        <span className={styles.footerLegal}>A learning platform for authorized, responsible security education.</span>
        <span className={styles.copyright}>© {new Date().getFullYear()} ROOTFORGE</span>
      </footer>
    </main>
  );
}

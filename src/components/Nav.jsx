import styles from './Nav.module.css'

export default function Nav({ sections, activeSection, scrollProgress }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.progressBar} style={{ width: `${scrollProgress * 100}%` }} />
      <div className={styles.inner}>
        <span className={styles.logo} onClick={() => scrollTo('hero')}>
          <span className={styles.logoIcon}>∆</span>
          Action-Belief Gap
        </span>
        <ul className={styles.links}>
          {sections.map(s => (
            <li key={s.id}>
              <button
                className={`${styles.link} ${activeSection === s.id ? styles.active : ''}`}
                onClick={() => scrollTo(s.id)}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
        <a
          href="https://arxiv.org/abs/2511.13240"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.paperBtn}
        >
          Read Paper →
        </a>
      </div>
    </nav>
  )
}

import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.glow1} />
        <div className={styles.glow2} />
        <div className={styles.grid} />
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className="tag tag-primary">arXiv 2511.13240</span>
          <span className={styles.dot}>·</span>
          <span className={styles.venue}>November 2025 (v1) · February 2026 (v3)</span>
        </div>

        <h1 className={styles.title}>
          Knowing What You Know<br />
          <span className={styles.titleAccent}>Is Not Enough</span>
        </h1>

        <p className={styles.subtitle}>
          LLM confidences don't align with their actions
        </p>

        <p className={styles.thesis}>
          When language models act as agents — placing bets, calling tools, responding to
          pushback — their stated confidence estimates no longer predict or govern their behavior.
          A new paper quantifies this <strong>action-belief gap</strong> across 7 models and
          3 experimental settings, finding that static calibration metrics like ECE are nearly
          uncorrelated (ρ = 0.17) with how consistently a model acts on its expressed beliefs.
        </p>

        <div className={styles.authors}>
          <span className={styles.authorsLabel}>Authors</span>
          <span className={styles.authorsList}>
            Arka Pal, Teo Kitanovski, Arthur Liang, Akilesh Potti, Micah Goldblum
          </span>
        </div>

        <div className={styles.actions}>
          <a
            href="https://arxiv.org/abs/2511.13240"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryBtn}
          >
            Read the Paper →
          </a>
          <button
            className={styles.secondaryBtn}
            onClick={() => document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore the Findings ↓
          </button>
        </div>

        <div className={styles.statRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>0.17</span>
            <span className={styles.statLabel}>ECE ↔ Consistency<br/>correlation</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>0.51</span>
            <span className={styles.statLabel}>Performance ↔ Consistency<br/>correlation</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>3</span>
            <span className={styles.statLabel}>Experimental<br/>settings tested</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>7</span>
            <span className={styles.statLabel}>Models across<br/>5 families</span>
          </div>
        </div>
      </div>
    </section>
  )
}

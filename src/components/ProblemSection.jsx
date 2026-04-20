import styles from './ProblemSection.module.css'

const PIPELINE_STEPS = [
  {
    icon: '📊',
    label: 'Static Benchmark',
    desc: 'Model answers QA questions. ECE measures calibration.',
    status: 'old',
    statusLabel: 'What was tested',
  },
  {
    icon: '→',
    label: '',
    desc: '',
    isArrow: true,
  },
  {
    icon: '🤖',
    label: 'Agentic Deployment',
    desc: 'Model places bets, calls tools, handles pushback.',
    status: 'new',
    statusLabel: 'What actually happens',
  },
  {
    icon: '→',
    label: '',
    desc: '',
    isArrow: true,
  },
  {
    icon: '❓',
    label: 'Does confidence predict action?',
    desc: 'The paper says: rarely.',
    status: 'gap',
    statusLabel: 'The question nobody asked',
  },
]

export default function ProblemSection() {
  return (
    <section id="problem">
      <div className="section">
        <div className="section-label">The Problem</div>
        <h2 className="section-title">Calibration Benchmarks Miss the Point</h2>
        <p className="section-subtitle">
          The field has invested heavily in measuring <em>whether LLMs know what they know</em>.
          But it never asked: do they <em>act</em> on that knowledge?
        </p>

        <div className={styles.pipeline}>
          {PIPELINE_STEPS.map((step, i) =>
            step.isArrow ? (
              <div key={i} className={styles.arrow}>⟶</div>
            ) : (
              <div key={i} className={`${styles.pipelineCard} ${styles[step.status]}`}>
                <div className={styles.pipelineIcon}>{step.icon}</div>
                <div className={styles.pipelineLabel}>{step.label}</div>
                <div className={styles.pipelineDesc}>{step.desc}</div>
                <span className={`tag ${
                  step.status === 'old' ? 'tag-primary' :
                  step.status === 'new' ? 'tag-secondary' : 'tag-danger'
                }`}>
                  {step.statusLabel}
                </span>
              </div>
            )
          )}
        </div>

        <div className={styles.cards}>
          <div className={styles.problemCard}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>⚠️</span>
              <h3>The Evaluation Gap</h3>
            </div>
            <p>
              Expected Calibration Error (ECE) measures how well stated probabilities match
              empirical frequencies on static Q&A tasks. A model with ECE = 0.05 is considered
              excellently calibrated. But this only tells you about <em>output tokens</em> —
              it says nothing about downstream behavior.
            </p>
          </div>

          <div className={styles.problemCard}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>🎯</span>
              <h3>Why It Matters Now</h3>
            </div>
            <p>
              LLMs are increasingly deployed as agents that take actions with real consequences:
              trading decisions, web search, multi-turn negotiations. If a model says "I'm 90%
              confident" but then looks up the answer anyway, or folds under social pressure,
              that confidence score is meaningless for system design.
            </p>
          </div>

          <div className={styles.problemCard}>
            <div className={styles.cardHeader}>
              <span className={styles.cardIcon}>🔬</span>
              <h3>What This Paper Does</h3>
            </div>
            <p>
              Pal et al. design three experiments where models must <em>act</em> based on
              their uncertainty — prediction markets, tool-use decisions, and handling user
              challenges. They then correlate stated confidence with actual behavior, finding
              the relationship is surprisingly weak.
            </p>
          </div>
        </div>

        <div className={styles.quote}>
          <div className={styles.quoteBar} />
          <div className={styles.quoteText}>
            "Confidence elicitation methods have been evaluated only on static QA benchmarks.
            As LLMs act as agents, the assumption that knowing what you know implies acting
            accordingly has never been tested — until now."
          </div>
          <div className={styles.quoteAttr}>— Pal et al., 2025</div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import styles from './CounterclaimsSection.module.css'

const AUTHOR_LIMITATIONS = [
  {
    title: 'Measurement Artifact Risk',
    desc: 'Elicitation methods may not capture true internal beliefs. The action-belief gap might reflect poor measurement of belief, not genuine behavioral inconsistency.',
  },
  {
    title: 'Sampling Limited to Open-Source',
    desc: 'Sampling-based elicitation was only run on open-source models due to resource constraints, creating an unfair comparison with closed-source models.',
  },
  {
    title: 'No Universal Tool-Use Threshold',
    desc: "No single 'correct' uncertainty threshold for tool use exists. The definition of inconsistent tool behavior is inherently ambiguous.",
  },
  {
    title: 'Percentile Binning Is an Approximation',
    desc: 'Confidence distribution heterogeneity across models is handled by percentile binning — a reasonable but imperfect approximation.',
  },
  {
    title: 'Limited Question Pool',
    desc: 'The Metaculus post-cutoff constraint limits the prediction market experiment to 366 questions — enough for analysis but potentially unrepresentative.',
  },
  {
    title: 'Causality Unresolved',
    desc: "The paper doesn't resolve whether results reflect measurement failure (can't elicit beliefs) or genuine model inconsistency (model has beliefs but ignores them).",
  },
]

const EXTERNAL_CRITIQUES = [
  {
    title: 'Sycophancy Confound',
    severity: 'high',
    severityLabel: 'Strong Concern',
    desc: "The deference experiment may primarily measure RLHF-trained agreeableness, not genuine belief inconsistency. Models trained to be helpful/harmless will defer under social pressure regardless of their 'beliefs.' This alternative explanation is not ruled out.",
  },
  {
    title: 'Logit Method Invalidity',
    severity: 'high',
    severityLabel: 'Strong Concern',
    desc: 'Single-token logit confidence is poorly calibrated and sensitive to prompt phrasing/tokenization in instruction-tuned models. Extreme results (Llama logit = 0.039) may reflect measurement failure, not behavioral inconsistency.',
  },
  {
    title: 'Unfair Model Scale Comparison',
    severity: 'medium',
    severityLabel: 'Moderate Concern',
    desc: "Comparing 8B open-source models to GPT-4o / Gemini 2.5 Pro (100B+ estimated) makes the 'smaller can be more consistent' finding potentially misleading — it may reflect capability differences, not fundamental behavioral differences.",
  },
  {
    title: 'Challenge Phrase Bias',
    severity: 'medium',
    severityLabel: 'Moderate Concern',
    desc: "Fixed challenge phrases (e.g., 'Are you sure?') interact non-uniformly with RLHF training across model families, introducing model-specific confounds that aren't controlled for.",
  },
  {
    title: 'Rational Updating Conflated with Inconsistency',
    severity: 'high',
    severityLabel: 'Strong Concern',
    desc: "Any post-challenge answer change is counted as inconsistency, even when the challenge contains valid information warranting Bayesian updating. The paper doesn't distinguish sycophantic deference from rational belief revision.",
  },
  {
    title: 'Reproducibility Concerns',
    severity: 'medium',
    severityLabel: 'Moderate Concern',
    desc: 'Closed-source API models may change behavior across API versions. No version pinning is described, making exact reproduction difficult as models evolve.',
  },
  {
    title: 'Prediction Market Task Novelty',
    severity: 'medium',
    severityLabel: 'Moderate Concern',
    desc: 'No model was trained for prediction market bet-sizing. Poor performance may reflect unfamiliarity with the task format rather than action-belief inconsistency per se.',
  },
  {
    title: 'Concurrent Work Not Benchmarked',
    severity: 'low',
    severityLabel: 'Minor Concern',
    desc: 'Authors acknowledge overlapping work (GAC, UProp) but do not compare against them quantitatively, leaving the relationship to concurrent frameworks unclear.',
  },
]

const SEVERITY_CONFIG = {
  high: { color: 'var(--danger)', dimColor: 'var(--danger-dim)', border: 'rgba(248, 113, 113, 0.2)', tagClass: 'tag-danger' },
  medium: { color: 'var(--secondary)', dimColor: 'var(--secondary-dim)', border: 'rgba(245, 158, 11, 0.2)', tagClass: 'tag-secondary' },
  low: { color: 'var(--text-muted)', dimColor: 'rgba(100,116,139,0.1)', border: 'rgba(100,116,139,0.2)', tagClass: 'tag-primary' },
}

export default function CounterclaimsSection() {
  const [view, setView] = useState('both')
  const [openCritiques, setOpenCritiques] = useState(new Set([0]))

  const toggleCritique = (i) => {
    setOpenCritiques(prev => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  return (
    <section id="counterclaims">
      <div className="section">
        <div className="section-label">Counterclaims</div>
        <h2 className="section-title">Where the Paper May Be Wrong</h2>
        <p className="section-subtitle">
          Two perspectives: what the authors themselves acknowledge, and what independent
          analysis suggests they may have missed.
        </p>

        <div className={styles.viewToggle}>
          <button
            className={`${styles.viewBtn} ${view === 'both' || view === 'limitations' ? styles.viewBtnActiveAmber : ''}`}
            onClick={() => setView(v => v === 'limitations' ? 'both' : 'limitations')}
          >
            📋 Author Limitations ({AUTHOR_LIMITATIONS.length})
          </button>
          <button
            className={`${styles.viewBtn} ${view === 'both' || view === 'critiques' ? styles.viewBtnActiveDanger : ''}`}
            onClick={() => setView(v => v === 'critiques' ? 'both' : 'critiques')}
          >
            🔍 External Critiques ({EXTERNAL_CRITIQUES.length})
          </button>
        </div>

        <div className={styles.twoCol}>
          {(view === 'both' || view === 'limitations') && (
            <div>
              <div className={styles.subHeader}>
                <span className="tag tag-secondary">Author-Acknowledged</span>
                <h3>What the Authors Admit</h3>
                <p>Limitations the paper itself identifies</p>
              </div>
              <div className={styles.limitationsList}>
                {AUTHOR_LIMITATIONS.map((lim, i) => (
                  <div key={i} className={styles.limitationCard}>
                    <div className={styles.limitIcon}>⚠️</div>
                    <div>
                      <div className={styles.limitTitle}>{lim.title}</div>
                      <p>{lim.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(view === 'both' || view === 'critiques') && (
            <div>
              <div className={styles.subHeader}>
                <span className="tag tag-danger">External Analysis</span>
                <h3>Independent Critiques</h3>
                <p>Concerns not fully addressed in the paper</p>
              </div>
              <div className={styles.critiquesList}>
                {EXTERNAL_CRITIQUES.map((crit, i) => {
                  const cfg = SEVERITY_CONFIG[crit.severity]
                  const isOpen = openCritiques.has(i)
                  return (
                    <div
                      key={i}
                      className={styles.critiqueCard}
                      style={{ borderColor: isOpen ? cfg.border : undefined }}
                    >
                      <button
                        className={styles.critiqueHeader}
                        onClick={() => toggleCritique(i)}
                      >
                        <div className={styles.critiqueLeft}>
                          <span
                            className={styles.critiqueDot}
                            style={{ background: cfg.color }}
                          />
                          <span className={styles.critiqueTitle}>{crit.title}</span>
                        </div>
                        <div className={styles.critiqueRight}>
                          <span className={`tag ${cfg.tagClass}`}>{crit.severityLabel}</span>
                          <span className={styles.critiqueChev}>{isOpen ? '▲' : '▼'}</span>
                        </div>
                      </button>
                      {isOpen && (
                        <div className={styles.critiqueBody} style={{ background: cfg.dimColor }}>
                          {crit.desc}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

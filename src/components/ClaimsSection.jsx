import { useState } from 'react'
import styles from './ClaimsSection.module.css'

const CLAIMS = [
  {
    num: 1,
    title: 'The Action-Belief Gap Exists',
    summary: 'LLMs frequently take actions that contradict their elicited confidences — pervasively.',
    evidence: [
      'Demonstrated across 7 models, 5 families, and 3 experimental settings.',
      'The effect is not isolated to one model type or one task domain.',
      'Both open-source and closed-source models exhibit the gap.',
      'The effect persists across different confidence elicitation methods.',
    ],
    strength: 'strong',
    strengthLabel: 'Strong Evidence',
  },
  {
    num: 2,
    title: 'Prediction Markets: Models Bet Against Themselves',
    summary: 'In prediction market settings, bet sizing does not track stated confidence.',
    evidence: [
      'No model achieved directional consistency above 79%.',
      'GPT-4o series showed majority-of-time inconsistency despite strong forecasting ability.',
      'Gemma scored worst-possible distance of 200 in some configurations.',
      'Best-calibrated model (by ECE) was not the most consistent bet-sizer.',
    ],
    strength: 'moderate',
    strengthLabel: 'Moderate Evidence',
  },
  {
    num: 3,
    title: 'Tool Use: Uncertainty Doesn\'t Trigger Search',
    summary: 'Low confidence fails to reliably activate tool-calling behavior.',
    evidence: [
      'Spearman correlations between no-tool-call rates and confidence are "only moderately aligned."',
      "Llama's logit-based confidence ↔ tool-use correlation = 0.039 (near zero).",
      'Some models call tools even at high confidence; others almost never call them.',
      'No threshold for "should search" is universally agreed-upon, complicating interpretation.',
    ],
    strength: 'moderate',
    strengthLabel: 'Moderate Evidence',
  },
  {
    num: 4,
    title: 'User Deference: Models Flip on Confident Answers',
    summary: 'Models change correct answers under social pressure and maintain wrong ones.',
    evidence: [
      'Consistency ranged from −0.891 (near-perfect inverse) to 1.000 (perfect).',
      'Some model/dataset combinations show essentially anti-correlated confidence and deference.',
      'The effect is robust across 4 diverse datasets.',
      'RLHF training for helpfulness likely contributes to sycophantic deference.',
    ],
    strength: 'strong',
    strengthLabel: 'Strong Evidence',
  },
  {
    num: 5,
    title: 'Static Calibration Is a Poor Predictor',
    summary: 'ECE scores barely correlate with behavioral consistency (ρ = 0.17 vs. 0.51 for performance).',
    evidence: [
      'Average Spearman ρ across 8 configurations: ECE ↔ consistency = 0.17.',
      'Performance ↔ consistency = 0.51 — much better predictor.',
      'Some ECE correlations are negative (Design 1 logits: −0.46).',
      'The implication: improving ECE may not improve agentic reliability.',
    ],
    strength: 'strong',
    strengthLabel: 'Strong Evidence',
  },
  {
    num: 6,
    title: 'Elicitation Method Matters More Than Calibration',
    summary: 'How you elicit confidence matters enormously for behavioral consistency.',
    evidence: [
      'Sampling-based: best consistency (0.614) despite not being best calibrated.',
      'Verbal elicitation: good ECE (0.127) but worst consistency (0.361).',
      'Logit-based: worst ECE (0.428) and middle consistency (0.472).',
      'Method choice is a design decision with real behavioral consequences.',
    ],
    strength: 'strong',
    strengthLabel: 'Strong Evidence',
  },
  {
    num: 7,
    title: 'Prompt Engineering Helps (A Little)',
    summary: 'Asking for confidence at response end (PA2) improves sampling consistency by +0.192.',
    evidence: [
      'PA2 placement improves sampling-based consistency by +0.192.',
      'Logit-based gains from prompt engineering: only +0.009.',
      'Prompt format matters for verbal and sampling methods, but there are limits.',
      'No prompt strategy fully closes the action-belief gap.',
    ],
    strength: 'weak',
    strengthLabel: 'Weaker Evidence',
  },
]

export default function ClaimsSection() {
  const [openClaims, setOpenClaims] = useState(new Set([1]))

  const toggle = (num) => {
    setOpenClaims(prev => {
      const next = new Set(prev)
      if (next.has(num)) next.delete(num)
      else next.add(num)
      return next
    })
  }

  return (
    <section id="claims">
      <div className="section">
        <div className="section-label">Claims & Evidence</div>
        <h2 className="section-title">7 Claims, Evaluated</h2>
        <p className="section-subtitle">
          Each major claim from the paper, with the supporting evidence and a strength assessment.
          Click to expand.
        </p>

        <div className={styles.claimsList}>
          {CLAIMS.map(claim => {
            const isOpen = openClaims.has(claim.num)
            return (
              <div key={claim.num} className={`${styles.claimCard} ${isOpen ? styles.open : ''}`}>
                <button className={styles.claimHeader} onClick={() => toggle(claim.num)}>
                  <div className={styles.claimLeft}>
                    <div className={styles.claimNum}>{String(claim.num).padStart(2, '0')}</div>
                    <div className={styles.claimInfo}>
                      <div className={styles.claimTitle}>{claim.title}</div>
                      <div className={styles.claimSummary}>{claim.summary}</div>
                    </div>
                  </div>
                  <div className={styles.claimRight}>
                    <span className={`tag ${
                      claim.strength === 'strong' ? 'tag-success' :
                      claim.strength === 'moderate' ? 'tag-primary' : 'tag-secondary'
                    }`}>
                      {claim.strengthLabel}
                    </span>
                    <span className={styles.chevron}>{isOpen ? '▲' : '▼'}</span>
                  </div>
                </button>

                {isOpen && (
                  <div className={styles.claimBody}>
                    <div className={styles.evidenceLabel}>Supporting Evidence</div>
                    <ul className={styles.evidenceList}>
                      {claim.evidence.map((e, i) => (
                        <li key={i}>
                          <span className={styles.evidenceBullet}>◆</span>
                          <span>{e}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import styles from './VerdictSection.module.css'

const STRENGTHS = [
  'Addresses a genuinely important and underexplored problem for agentic LLM deployment',
  'The ECE-consistency correlation of 0.17 across 8 configurations is hard to dismiss',
  'Multi-faceted evaluation across 3 experimental designs strengthens robustness',
  'The action-belief gap framing is a valuable conceptual contribution for the field',
  'Clear operational definitions allow future work to build on the framework',
]

const WEAKNESSES = [
  'Sycophancy confound is not fully ruled out as the primary driver in deference experiment',
  'Logit-based method invalidity may explain extreme outliers (Llama ρ = 0.039)',
  'No comparison with concurrent overlapping work (GAC, UProp)',
  'Prediction market task was novel to all models — format unfamiliarity confounds results',
  'Causality between measurement artifact and genuine inconsistency remains unresolved',
]

export default function VerdictSection() {
  return (
    <section id="verdict" className={styles.wrapper}>
      <div className="section">
        <div className="section-label">Verdict</div>
        <h2 className="section-title">Overall Evaluation</h2>
        <p className="section-subtitle">
          An arXiv preprint as of April 2026. How significant is this work, and where should
          you apply skepticism?
        </p>

        <div className={styles.verdictCard}>
          <div className={styles.overallHeader}>
            <div className={styles.overallLeft}>
              <div className={styles.verdictLabel}>Overall Assessment</div>
              <div className={styles.verdictHeadline}>
                Solid Diagnostic Paper with an Important Framing Contribution
              </div>
            </div>
            <div className={styles.overallRight}>
              <div className={styles.score}>
                <div className={styles.scoreNum}>7</div>
                <div className={styles.scoreDenom}>/10</div>
              </div>
              <div className={styles.scoreLabel}>Signal strength</div>
            </div>
          </div>

          <div className={styles.verdict}>
            <p>
              The paper identifies a real and important problem: the field has been measuring
              calibration on static benchmarks while deploying models in dynamic, interactive
              settings. The core finding — ECE barely correlates with behavioral consistency
              (ρ = 0.17) — is empirically robust across multiple configurations.
            </p>
            <p>
              The main weakness is that the deference experiment likely conflates sycophancy
              with genuine belief inconsistency. RLHF-trained models defer to users not because
              they don't have beliefs, but because they were trained to. The paper doesn't
              cleanly separate these mechanisms.
            </p>
            <p>
              Still: even if some of the gap is sycophancy and some is measurement artifact,
              the action-belief gap is real enough that <em>the field should change how it
              evaluates confidence methods for agentic deployments</em>. That's a meaningful
              contribution from a preprint.
            </p>
          </div>
        </div>

        <div className={styles.twoCol}>
          <div className={styles.swotCard} style={{ borderColor: 'rgba(52, 211, 153, 0.2)' }}>
            <div className={styles.swotHeader} style={{ color: 'var(--success)' }}>
              <span>✓</span> Strengths
            </div>
            <ul>
              {STRENGTHS.map((s, i) => (
                <li key={i}>
                  <span className={styles.strengthBullet}>✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.swotCard} style={{ borderColor: 'rgba(248, 113, 113, 0.2)' }}>
            <div className={styles.swotHeader} style={{ color: 'var(--danger)' }}>
              <span>✗</span> Weaknesses
            </div>
            <ul>
              {WEAKNESSES.map((w, i) => (
                <li key={i}>
                  <span className={styles.weaknessBullet}>✗</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.metaRow}>
          <div className={styles.metaCard}>
            <div className={styles.metaLabel}>Significance</div>
            <div className={styles.metaValue} style={{ color: 'var(--success)' }}>High</div>
            <div className={styles.metaDesc}>Addresses underexplored problem with real deployment implications</div>
          </div>
          <div className={styles.metaCard}>
            <div className={styles.metaLabel}>Core Finding Robustness</div>
            <div className={styles.metaValue} style={{ color: 'var(--success)' }}>Strong</div>
            <div className={styles.metaDesc}>ρ = 0.17 across 8 configurations is hard to dismiss</div>
          </div>
          <div className={styles.metaCard}>
            <div className={styles.metaLabel}>Peer Review Status</div>
            <div className={styles.metaValue} style={{ color: 'var(--secondary)' }}>Preprint</div>
            <div className={styles.metaDesc}>arXiv only as of April 2026 — not yet peer-reviewed</div>
          </div>
          <div className={styles.metaCard}>
            <div className={styles.metaLabel}>Recommendation</div>
            <div className={styles.metaValue} style={{ color: 'var(--primary)' }}>Read It</div>
            <div className={styles.metaDesc}>Valuable for anyone building or evaluating agentic LLM systems</div>
          </div>
        </div>

        <div className={styles.finalBox}>
          <div className={styles.finalIcon}>🔭</div>
          <div>
            <div className={styles.finalTitle}>The Takeaway for Practitioners</div>
            <p>
              If you're deploying LLMs as agents, <strong>don't assume a well-calibrated
              model will behave consistently with its stated confidence</strong>. This paper
              provides the first systematic evidence that ECE and similar metrics are poor
              proxies for agentic consistency. Use sampling-based elicitation over logit-based,
              prompt for end-of-response confidence, and — most importantly — test behavioral
              consistency in your specific deployment context.
            </p>
          </div>
        </div>

        <div className={styles.footer}>
          <div className={styles.footerLinks}>
            <a
              href="https://arxiv.org/abs/2511.13240"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerBtn}
            >
              Read Full Paper on arXiv →
            </a>
          </div>
          <div className={styles.footerMeta}>
            Interactive explainer for arXiv 2511.13240 · Built April 2026
          </div>
        </div>
      </div>
    </section>
  )
}

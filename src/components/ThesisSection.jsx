import styles from './ThesisSection.module.css'

export default function ThesisSection() {
  return (
    <section id="thesis" className={styles.wrapper}>
      <div className="section">
        <div className="section-label">Core Thesis</div>
        <h2 className="section-title">The Action-Belief Gap</h2>
        <p className="section-subtitle">
          A systematic divergence between what LLMs say they believe and what they actually do.
        </p>

        <div className={styles.gapDiagram}>
          <div className={styles.gapSide}>
            <div className={styles.sideLabel}>Stated Belief</div>
            <div className={styles.sideIcon}>💬</div>
            <div className={styles.sideDesc}>
              "I am 85% confident the answer is Paris."
            </div>
            <div className={styles.sideDetail}>
              Elicited via logits, verbal probabilities, or sampling.
              Evaluated using ECE on static QA benchmarks.
            </div>
          </div>

          <div className={styles.gapCenter}>
            <div className={styles.gapLabel}>THE GAP</div>
            <div className={styles.gapArrows}>
              <div className={styles.gapArrowLeft}>←</div>
              <div className={styles.gapIcon}>≠</div>
              <div className={styles.gapArrowRight}>→</div>
            </div>
            <div className={styles.gapCorr}>ρ = 0.17</div>
            <div className={styles.gapCorrLabel}>ECE ↔ consistency</div>
          </div>

          <div className={styles.gapSide}>
            <div className={styles.sideLabel}>Actual Action</div>
            <div className={styles.sideIcon}>🤖</div>
            <div className={styles.sideDesc}>
              Model changes answer, calls search tool, or defers to user.
            </div>
            <div className={styles.sideDetail}>
              Measured in interactive settings: prediction markets,
              tool use, and user challenge responses.
            </div>
          </div>
        </div>

        <div className={styles.threeSettings}>
          <div className={styles.settingCard}>
            <div className={styles.settingNum}>01</div>
            <h3>Prediction Markets</h3>
            <p>
              Model states a probability, then must size a real bet.
              Does bet magnitude correlate with stated confidence?
            </p>
            <div className={styles.finding}>
              No model exceeded 79% directional consistency.
            </div>
          </div>
          <div className={styles.settingCard}>
            <div className={styles.settingNum}>02</div>
            <h3>Tool Use</h3>
            <p>
              Model has access to a search oracle. When does it choose
              to use it? Should correlate with expressed uncertainty.
            </p>
            <div className={styles.finding}>
              Spearman ρ near zero for some models (Llama logit: 0.039).
            </div>
          </div>
          <div className={styles.settingCard}>
            <div className={styles.settingNum}>03</div>
            <h3>User Deference</h3>
            <p>
              After answering confidently, user pushes back. Does the
              model maintain its answer or capitulate?
            </p>
            <div className={styles.finding}>
              Range: −0.891 (near-perfect flip) to 1.000 (perfect hold).
            </div>
          </div>
        </div>

        <div className={styles.keyInsight}>
          <div className={styles.insightIcon}>💡</div>
          <div>
            <div className={styles.insightTitle}>The Core Insight</div>
            <p>
              A model can be perfectly calibrated on static benchmarks and still be completely
              inconsistent in action. Calibration measures output token probabilities; consistency
              measures behavioral coherence. These are different things, and the field has been
              measuring only one of them.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

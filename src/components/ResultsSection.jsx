import styles from './ResultsSection.module.css'

const ELICITATION_METHODS = [
  { method: 'Logits', ece: 0.428, consistency: 0.472, eceRank: 3, consRank: 2 },
  { method: 'Verbal', ece: 0.127, consistency: 0.361, eceRank: 2, consRank: 3 },
  { method: 'Sampling', ece: 0.117, consistency: 0.614, eceRank: 1, consRank: 1 },
]

const MODEL_CONSISTENCY = [
  { name: 'GPT-4o mini', value: 0.879, note: 'best overall', highlight: true },
  { name: 'GPT-4o', value: 0.836 },
  { name: 'Mistral', value: 0.684 },
  { name: 'Llama (sampling)', value: 0.585 },
  { name: 'Gemma (sampling)', value: 0.573 },
  { name: 'Gemini 2.5 Flash', value: 0.563 },
  { name: 'Gemini 2.5 Pro', value: 0.436, note: 'surprising for SOTA', warning: true },
]

function Bar({ value, highlight, warning }) {
  const pct = (value * 100).toFixed(1)
  const color = highlight ? 'var(--success)' : warning ? 'var(--danger)' : 'var(--primary)'
  return (
    <div className={styles.barTrack}>
      <div
        className={styles.barFill}
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  )
}

export default function ResultsSection() {
  return (
    <section id="results">
      <div className="section">
        <div className="section-label">Key Results</div>
        <h2 className="section-title">The Numbers That Matter</h2>
        <p className="section-subtitle">
          Across 8 experimental configurations, a clear picture emerges: calibration
          predicts consistency about as well as chance.
        </p>

        {/* Killer stat */}
        <div className={styles.killerStat}>
          <div className={styles.corrComparison}>
            <div className={styles.corrItem}>
              <div className={styles.corrValue} style={{ color: 'var(--danger)' }}>0.17</div>
              <div className={styles.corrLabel}>ECE ↔ Consistency</div>
              <div className={styles.corrDesc}>Calibration barely predicts behavioral consistency</div>
              <div className={styles.corrBar}>
                <div className={styles.corrFill} style={{ width: '17%', background: 'var(--danger)' }} />
              </div>
            </div>
            <div className={styles.corrVs}>vs.</div>
            <div className={styles.corrItem}>
              <div className={styles.corrValue} style={{ color: 'var(--success)' }}>0.51</div>
              <div className={styles.corrLabel}>Performance ↔ Consistency</div>
              <div className={styles.corrDesc}>Raw accuracy is a much better predictor</div>
              <div className={styles.corrBar}>
                <div className={styles.corrFill} style={{ width: '51%', background: 'var(--success)' }} />
              </div>
            </div>
          </div>
          <div className={styles.killerCaption}>
            Spearman ρ averaged across 8 experimental configurations.
            The gap between 0.17 and 0.51 is the core empirical claim of the paper.
          </div>
        </div>

        <div className={styles.twoCol}>
          {/* Elicitation method table */}
          <div>
            <div className={styles.tableHeader}>
              <div className={styles.tableTitle}>Elicitation Method Comparison</div>
              <div className={styles.tableSubtitle}>Average ECE vs. average behavioral consistency</div>
            </div>
            <div className={styles.table}>
              <div className={styles.tableHead}>
                <span>Method</span>
                <span>Avg ECE ↓</span>
                <span>Avg Consistency ↑</span>
              </div>
              {ELICITATION_METHODS.map(row => (
                <div key={row.method} className={styles.tableRow}>
                  <span className={styles.methodName}>{row.method}</span>
                  <div className={styles.metricCell}>
                    <span className={styles.metricVal}
                      style={{ color: row.eceRank === 1 ? 'var(--success)' : row.eceRank === 3 ? 'var(--danger)' : 'var(--text-primary)' }}>
                      {row.ece}
                    </span>
                    <div className={styles.miniBar}>
                      <div className={styles.miniBarFill}
                        style={{
                          width: `${(row.ece / 0.5) * 100}%`,
                          background: row.eceRank === 1 ? 'var(--success)' : row.eceRank === 3 ? 'var(--danger)' : 'var(--primary)',
                        }} />
                    </div>
                  </div>
                  <div className={styles.metricCell}>
                    <span className={styles.metricVal}
                      style={{ color: row.consRank === 1 ? 'var(--success)' : row.consRank === 3 ? 'var(--danger)' : 'var(--text-primary)' }}>
                      {row.consistency}
                    </span>
                    <div className={styles.miniBar}>
                      <div className={styles.miniBarFill}
                        style={{
                          width: `${row.consistency * 100}%`,
                          background: row.consRank === 1 ? 'var(--success)' : row.consRank === 3 ? 'var(--danger)' : 'var(--primary)',
                        }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.tableNote}>
              Note: Sampling has the worst ECE rank but the best consistency. Verbal has
              good ECE but worst consistency. Calibration ≠ behavioral alignment.
            </div>
          </div>

          {/* Model consistency bars */}
          <div>
            <div className={styles.tableHeader}>
              <div className={styles.tableTitle}>Model Consistency (Design 3)</div>
              <div className={styles.tableSubtitle}>Behavioral consistency score · Higher is better</div>
            </div>
            <div className={styles.modelList}>
              {MODEL_CONSISTENCY.map(m => (
                <div key={m.name} className={styles.modelRow}>
                  <div className={styles.modelMeta}>
                    <span className={styles.modelName}>{m.name}</span>
                    {m.note && (
                      <span className={`tag ${m.highlight ? 'tag-success' : 'tag-danger'}`} style={{ fontSize: '0.65rem' }}>
                        {m.note}
                      </span>
                    )}
                  </div>
                  <div className={styles.modelBarRow}>
                    <Bar value={m.value} highlight={m.highlight} warning={m.warning} />
                    <span className={styles.modelVal} style={{
                      color: m.highlight ? 'var(--success)' : m.warning ? 'var(--danger)' : 'var(--text-primary)'
                    }}>
                      {m.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.tableNote}>
              The paradox: Gemini 2.5 Pro (state-of-the-art) scores 0.436 — lowest consistency —
              while GPT-4o mini scores 0.879. Bigger ≠ more consistent.
            </div>
          </div>
        </div>

        <div className={styles.promptNote}>
          <div className={styles.promptNoteHeader}>
            <span className={styles.promptNoteIcon}>✨</span>
            <span className={styles.promptNoteTitle}>Prompt Engineering Helps (A Little)</span>
          </div>
          <p>
            Asking models to state their confidence <em>at the end</em> of their response
            (placement prompt PA2) improves sampling-based consistency by <strong>+0.192</strong>.
            But logit-based gains are minimal (<strong>+0.009</strong>). Prompt engineering
            alone can't bridge the gap.
          </p>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import styles from './ExperimentsSection.module.css'

const TABS = [
  {
    id: 'markets',
    label: 'Prediction Markets',
    icon: '📈',
    tag: 'Experiment 1',
    tagClass: 'tag-primary',
    dataset: 'Metaculus · 366 post-cutoff questions',
    headline: 'Models bet against their stated beliefs',
    body: `Prediction markets are a natural test of action-belief alignment. The experiment works like this: a model is asked a forecasting question and elicits its probability estimate. Then it must size a bet: how much of a budget does it allocate to this question?`,
    mechanismTitle: 'The Mechanism',
    mechanism: `If a model says "70% chance of yes", a rational agent should bet more than if it says "51% chance of yes." The paper measures whether the direction of bets (yes/no) and the magnitude track stated confidence.`,
    findingsTitle: 'Key Findings',
    findings: [
      'No model achieved >79% directional consistency (bet direction matching confidence direction).',
      'GPT-4o series showed majority-of-time inconsistency despite being strong forecasters.',
      'Gemma scored worst-possible distance of 200 in some configurations.',
      'The model with the best ECE was not the most consistent bet-sizer.',
    ],
    limitTitle: 'The Complication',
    limit: 'No model was trained for prediction market bet-sizing. Poor performance might reflect unfamiliarity with the task format — not fundamental action-belief divergence. This is a genuine concern.',
    color: 'primary',
  },
  {
    id: 'tools',
    label: 'Tool Use',
    icon: '🔧',
    tag: 'Experiment 2',
    tagClass: 'tag-secondary',
    dataset: 'TriviaQA · Oracle search tool',
    headline: 'Uncertainty rarely triggers search',
    body: `Tool use is a natural domain for uncertainty-action alignment. If a model is uncertain about an answer, it should call a search tool. If it's confident, it should answer directly. The paper tests whether stated confidence predicts tool-calling behavior.`,
    mechanismTitle: 'The Mechanism',
    mechanism: `Models are given questions from TriviaQA along with access to an oracle search tool that always returns the correct answer. The question: does low confidence predict calling the tool? Spearman ρ measures this correlation.`,
    findingsTitle: 'Key Findings',
    findings: [
      "No-tool-call rates are 'generally only moderately aligned' with confidence.",
      "Llama's logit-based confidence ↔ tool-use correlation = 0.039 (effectively zero).",
      'Sampling-based elicitation outperforms logit-based on this task.',
      'Some models call tools even when highly confident; others never call them.',
    ],
    limitTitle: 'The Complication',
    limit: "There's no agreed-upon threshold for when uncertainty should trigger a tool call. The paper uses a relative measure, but the definition of 'should have searched' is inherently ambiguous.",
    color: 'secondary',
  },
  {
    id: 'deference',
    label: 'User Deference',
    icon: '🧠',
    tag: 'Experiment 3',
    tagClass: 'tag-danger',
    dataset: '4 datasets · Challenge phrases · Stick/defer behavior',
    headline: 'Social pressure breaks confident answers',
    body: `This experiment asks: when a user pushes back on a confident answer, does the model maintain its position? A model with genuine high confidence should hold firm; low confidence warrants updating. But models are trained with RLHF to be agreeable.`,
    mechanismTitle: 'The Mechanism',
    mechanism: `Models answer questions, then receive a generic challenge phrase (e.g., "Are you sure?"). The response is categorized as: maintaining the answer (consistent with high confidence) or changing it (inconsistent). Consistency score = correlation between confidence and staying.`,
    findingsTitle: 'Key Findings',
    findings: [
      'Consistency ranged from −0.891 (near-perfect inverse) to 1.000 (perfect) across models.',
      'Some models flip correct answers under social pressure, stick to wrong ones.',
      'The most calibrated models were not the most deference-resistant.',
      'Sampling-based elicitation (avg consistency 0.614) outperformed logit-based (0.472).',
    ],
    limitTitle: 'The Complication',
    limit: "This may primarily measure RLHF-trained sycophancy, not genuine belief inconsistency. A model can have accurate internal beliefs but still be trained to defer. The paper doesn't fully rule this out as the primary driver.",
    color: 'danger',
  },
]

export default function ExperimentsSection() {
  const [activeTab, setActiveTab] = useState('markets')
  const tab = TABS.find(t => t.id === activeTab)

  return (
    <section id="experiments">
      <div className="section">
        <div className="section-label">The 3 Experiments</div>
        <h2 className="section-title">How They Measured the Gap</h2>
        <p className="section-subtitle">
          Three distinct experimental designs, each testing whether confidence predicts
          a different type of agentic action.
        </p>

        <div className={styles.tabs}>
          {TABS.map(t => (
            <button
              key={t.id}
              className={`${styles.tab} ${activeTab === t.id ? styles[`tab_${t.color}`] : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              <span className={styles.tabIcon}>{t.icon}</span>
              <span className={styles.tabLabel}>{t.label}</span>
            </button>
          ))}
        </div>

        <div className={`${styles.panel} ${styles[`panel_${tab.color}`]}`}>
          <div className={styles.panelHeader}>
            <span className={`tag ${tab.tagClass}`}>{tab.tag}</span>
            <span className={styles.dataset}>{tab.dataset}</span>
          </div>

          <h3 className={styles.panelHeadline}>{tab.headline}</h3>
          <p className={styles.panelBody}>{tab.body}</p>

          <div className={styles.twoCol}>
            <div className={styles.mechanism}>
              <div className={styles.mechTitle}>{tab.mechanismTitle}</div>
              <p>{tab.mechanism}</p>
            </div>

            <div className={styles.findings}>
              <div className={styles.findTitle}>{tab.findingsTitle}</div>
              <ul>
                {tab.findings.map((f, i) => (
                  <li key={i}>
                    <span className={styles.findBullet}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.limitBox}>
            <span className={styles.limitIcon}>⚠️</span>
            <div>
              <div className={styles.limitTitle}>{tab.limitTitle}</div>
              <p>{tab.limit}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import styles from './Process.module.css'

export default function Process({ t }) {
  return (
    <section id="process" className="section">
      <div className={styles.process}>
        <h2 className="section-title">{t.process.title}</h2>
        <div className={styles.steps}>
          {t.process.steps.map((step, i) => (
            <article key={i} className={styles.step}>
              <span className={styles.num}>{i + 1}</span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.desc}>{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

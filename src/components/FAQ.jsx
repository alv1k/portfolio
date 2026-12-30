import styles from './FAQ.module.css'

export default function FAQ({ t }) {
  return (
    <section id="faq" className="section">
      <div className={styles.faq}>
        <h2 className="section-title">{t.faq.title}</h2>
        <div className={styles.list}>
          {t.faq.items.map((item, i) => (
            <details key={i} className={styles.item}>
              <summary className={styles.question}>{item.q}</summary>
              <p className={styles.answer}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

import styles from './Services.module.css'
import { telegramUrl } from '../contactLinks'

export default function Services({ t }) {
  return (
    <section id="services" className="section">
      <div className={styles.services}>
        <h2 className="section-title">{t.services.title}</h2>
        <p className={styles.subtitle}>{t.services.subtitle}</p>
        <div className={styles.grid}>
          {t.services.items.map((item, i) => (
            <article key={i} className={styles.card}>
              <div className={styles.head}>
                <h3 className={styles.title}>{item.title}</h3>
                <span className={styles.price}>{item.price}</span>
              </div>
              <p className={styles.desc}>{item.desc}</p>
              <ul className={styles.includes}>
                {item.includes.map((feature, j) => (
                  <li key={j}>
                    <span className={styles.check} aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={telegramUrl(t.services.tg_prefill.replace('{service}', item.title))}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cta}
              >
                {t.services.cta} →
              </a>
            </article>
          ))}
        </div>
        <p className={styles.note}>{t.services.note}</p>
      </div>
    </section>
  )
}

import { useState } from 'react'
import styles from './Brief.module.css'
import { telegramUrl } from '../contactLinks'

export default function Brief({ t }) {
  const serviceOptions = t.services.items.map((item) => item.title)
  const [service, setService] = useState(serviceOptions[0])
  const [budget, setBudget] = useState(t.brief.budgets[0])
  const [task, setTask] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const message = [
    `${t.brief.service_label}: ${service}`,
    `${t.brief.budget_label}: ${budget}`,
    '',
    `${t.brief.task_label}: ${task || '—'}`,
    '',
    `${t.brief.name_label}: ${name || '—'}`,
    `${t.brief.email_label}: ${email || '—'}`,
  ].join('\n')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('success')
      setTask('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="brief" className="section">
      <div className={styles.brief}>
        <h2 className="section-title">{t.brief.title}</h2>
        <p className={styles.subtitle}>{t.brief.subtitle}</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <label className={styles.field}>
              <span className={styles.label}>{t.brief.service_label}</span>
              <select className={styles.select} value={service} onChange={(e) => setService(e.target.value)}>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.label}>{t.brief.budget_label}</span>
              <select className={styles.select} value={budget} onChange={(e) => setBudget(e.target.value)}>
                {t.brief.budgets.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>
          <label className={styles.field}>
            <span className={styles.label}>{t.brief.task_label}</span>
            <textarea
              className={styles.textarea}
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder={t.brief.task_placeholder}
              required
              maxLength={4000}
            />
          </label>
          <div className={styles.row}>
            <label className={styles.field}>
              <span className={styles.label}>{t.brief.name_label}</span>
              <input
                className={styles.input}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>{t.brief.email_label}</span>
              <input
                className={styles.input}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </label>
          </div>
          <div className={styles.actions}>
            <button className={styles.submit} type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? t.brief.sending : t.brief.submit}
            </button>
            <a
              className={styles.telegram}
              href={telegramUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.brief.telegram_btn}
            </a>
          </div>
          {status === 'success' && <p className={`${styles.status} ${styles.success}`} role="status">{t.brief.success}</p>}
          {status === 'error' && <p className={`${styles.status} ${styles.error}`} role="alert">{t.brief.error}</p>}
          <p className={styles.privacy} dangerouslySetInnerHTML={{ __html: t.brief.privacy }} />
        </form>
      </div>
    </section>
  )
}

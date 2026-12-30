import { useEffect, useRef, useState } from 'react'
import styles from './Projects.module.css'
import { projects } from '../data/projects'

function MockupDevice({ type, children }) {
  if (type === 'phone') {
    return (
      <div className={styles.mockup_phone}>
        <div className={styles.phone_screen}>{children}</div>
        <div className={styles.phone_notch} />
      </div>
    )
  }
  return (
    <div className={styles.mockup_laptop}>
      <div className={styles.laptop_screen}>{children}</div>
      <div className={styles.laptop_base} />
    </div>
  )
}

function ProjectCard({ project, t, lang }) {
  const ref = useRef(null)
  const content = project[lang] || project.ru
  const mockupType = project.screenshotType || 'laptop'
  const hasScreenshot = project.screenshot

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`fade-in ${styles.card}`}>
      <div className={styles.card_visual}>
        <MockupDevice type={mockupType}>
          {hasScreenshot ? (
            <img
              src={project.screenshot}
              alt={content.title}
              className={styles.screenshot_img}
            />
          ) : (
            <div className={styles.mockup_content} style={{ '--mockup-color': project.color }}>
              <div className={styles.mockup_header}>
                <div className={styles.mockup_dot} />
                <div className={styles.mockup_dot} />
                <div className={styles.mockup_dot} />
              </div>
              <div className={styles.mockup_body}>
                <div className={styles.mockup_line} style={{ width: '60%' }} />
                <div className={styles.mockup_line} style={{ width: '80%' }} />
                <div className={styles.mockup_line} style={{ width: '45%' }} />
                <div className={styles.mockup_block} />
                <div className={styles.mockup_line} style={{ width: '70%' }} />
                <div className={styles.mockup_line} style={{ width: '55%' }} />
                <div className={styles.mockup_block} />
                <div className={styles.mockup_line} style={{ width: '90%' }} />
              </div>
            </div>
          )}
        </MockupDevice>
      </div>

      <div className={styles.card_info}>
        <div className={styles.card_header}>
          <div className={styles.project_dot} style={{ background: project.color }} />
          <div>
            <h3 className={styles.project_title}>{content.title}</h3>
            <p className={styles.project_subtitle}>{content.subtitle}</p>
            <span className={styles.type_badge} style={{ '--badge-color': project.color }}>
              {t.projects.type_badges[project.type]}
            </span>
            {content.priceLabel && (
              <span className={styles.price_label}>{content.priceLabel}</span>
            )}
          </div>
        </div>
        <p className={styles.project_desc}>{content.description}</p>

        <div className={styles.features}>
          <h4 className={styles.features_title}>{t.projects.features_title}</h4>
          <ul className={styles.features_list}>
            {content.features.map((f, i) => (
              <li key={i} className={styles.feature_item}>
                <span className={styles.feature_check}>&#10003;</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.stack}>
          <h4 className={styles.stack_title}>{t.projects.stack_title}</h4>
          <div className={styles.stack_badges}>
            {project.stack.map((s, i) => (
              <span key={i} className={styles.stack_badge}>{s}</span>
            ))}
          </div>
        </div>

        <div className={styles.card_actions}>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.demo_btn}
              style={{ '--btn-color': project.color }}
            >
              {t.projects.demo_btn} &rarr;
            </a>
          )}
          {project.apk && (
            <a
              href={project.apk}
              className={styles.demo_btn}
              style={{ '--btn-color': project.color }}
            >
              {t.projects.apk_btn} &darr;
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects({ t, lang }) {
  const [filter, setFilter] = useState('all')
  const filters = ['all', 'mobile', 'web', 'bot']
  const visible = filter === 'all' ? projects : projects.filter(p => p.type === filter)

  return (
    <section id="projects" className="section">
      <h2 className="section-title">{t.projects.title}</h2>
      <div className={styles.filters}>
        {filters.map(f => (
          <button
            key={f}
            className={`${styles.filter_btn} ${filter === f ? styles.filter_btn_active : ''}`}
            onClick={() => setFilter(f)}
          >
            {t.projects.filters[f]}
          </button>
        ))}
      </div>
      <div className={styles.cards_grid}>
        {visible.map(project => (
          <ProjectCard key={project.id} project={project} t={t} lang={lang} />
        ))}
      </div>
    </section>
  )
}

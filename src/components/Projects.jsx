import { useEffect, useRef, useState } from 'react'
import styles from './Projects.module.css'
import { projects } from '../data/projects'
import { telegramUrl } from '../contactLinks'

function MockupDevice({ type, children }) {
  if (type === 'phone') {
    return (
      <div className={styles.mockup_phone}>
        <div className={styles.phone_screen}>
          <div className={styles.phone_statusbar} aria-hidden="true">
            <span className={styles.phone_camera} />
          </div>
          <div className={styles.phone_content}>{children}</div>
        </div>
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

function buildSlides(project) {
  const slides = []
  if (project.video) slides.push({ type: 'video', ...project.video })
  for (const src of project.screenshots || []) slides.push({ type: 'image', src })
  if (!slides.length && project.screenshot) slides.push({ type: 'image', src: project.screenshot })
  return slides
}

function ProjectCard({ project, t, lang, onOpenMedia }) {
  const ref = useRef(null)
  const content = project[lang] || project.ru
  const mockupType = project.screenshotType || 'laptop'
  const slides = buildSlides(project)
  const [slideIndex, setSlideIndex] = useState(0)
  const slide = slides[slideIndex]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const go = (delta) => {
    setSlideIndex((i) => (i + delta + slides.length) % slides.length)
  }

  const openSlide = () => {
    if (!slide) return
    onOpenMedia({ ...slide, title: content.title })
  }

  return (
    <div ref={ref} className={`fade-in ${styles.card}`}>
      <div className={styles.card_visual}>
        <MockupDevice type={mockupType}>
          {slide ? (
            <div className={styles.gallery}>
              <div
                className={styles.gallery_slide}
                onClick={openSlide}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSlide() } }}
                role="button"
                tabIndex={0}
                aria-label={`${content.title} — ${slide.type === 'video' ? 'video demo' : 'screenshot'}`}
              >
                {slide.type === 'video' ? (
                  <video
                    key={slide.loop}
                    src={slide.loop}
                    poster={slide.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className={styles.gallery_media}
                  />
                ) : (
                  <img
                    src={slide.src}
                    alt={`${content.title} — ${slideIndex + 1}`}
                    loading="lazy"
                    decoding="async"
                    className={styles.gallery_media}
                  />
                )}
              </div>
              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    className={`${styles.gallery_nav} ${styles.gallery_prev}`}
                    onClick={(e) => { e.stopPropagation(); go(-1) }}
                    aria-label="Previous"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className={`${styles.gallery_nav} ${styles.gallery_next}`}
                    onClick={(e) => { e.stopPropagation(); go(1) }}
                    aria-label="Next"
                  >
                    ›
                  </button>
                  <div className={styles.gallery_dots}>
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`${styles.gallery_dot} ${i === slideIndex ? styles.gallery_dot_active : ''}`}
                        onClick={(e) => { e.stopPropagation(); setSlideIndex(i) }}
                        aria-label={`${i + 1} / ${slides.length}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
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

        {content.result && (
          <div className={styles.result}>
            <h4 className={styles.result_title}>{t.projects.result_title}</h4>
            <p className={styles.result_text}>{content.result}</p>
          </div>
        )}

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
          <a
            href={telegramUrl(t.projects.discuss_prefill.replace('{project}', content.title))}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.discuss_btn}
          >
            {t.projects.discuss_btn} &rarr;
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Projects({ t, lang }) {
  const [filter, setFilter] = useState('all')
  const [activeMedia, setActiveMedia] = useState(null)
  const filters = ['all', 'mobile', 'web', 'bot']
  const visible = filter === 'all' ? projects : projects.filter(p => p.type === filter)

  useEffect(() => {
    if (!activeMedia) return
    const onKey = (e) => { if (e.key === 'Escape') setActiveMedia(null) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeMedia])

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
          <ProjectCard
            key={project.id}
            project={project}
            t={t}
            lang={lang}
            onOpenMedia={setActiveMedia}
          />
        ))}
      </div>
      {activeMedia && (
        <div
          className={styles.video_modal}
          onClick={() => setActiveMedia(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeMedia.title}
        >
          <div
            className={activeMedia.type === 'video' ? styles.video_dialog : styles.image_dialog}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.video_close}
              onClick={() => setActiveMedia(null)}
              aria-label="Close"
            >
              ×
            </button>
            {activeMedia.type === 'video' ? (
              <video
                src={activeMedia.full}
                poster={activeMedia.poster}
                controls
                autoPlay
                playsInline
                className={styles.video_full}
              />
            ) : (
              <img src={activeMedia.src} alt={activeMedia.title} className={styles.image_full} />
            )}
          </div>
        </div>
      )}
    </section>
  )
}

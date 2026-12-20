import Link from 'next/link'
import { clients, experience, openSource, projects, services, site, ui, type Locale, type Project } from '@/lib/content'

const labelEs: Record<string, string> = {
  'Advisor PWA': 'PWA de la asesora',
  'Excel / CSV import': 'Importación Excel / CSV',
  'Domain rules': 'Reglas del negocio',
  'Next.js web': 'Web en Next.js',
  'React Native app': 'App en React Native',
  'MCP server': 'Servidor MCP',
  Editor: 'Editor',
  'Agronomist review': 'Revisión del agrónomo',
  'Public PWA': 'PWA pública',
  'Client app': 'App de clientas',
  'Salon app': 'App del salón',
  'Pre-reservation engine': 'Motor de pre-reserva',
  'Booking web': 'Web de reservas',
  'Flutter app': 'App en Flutter',
  'Local notifications': 'Notificaciones locales',
  Analytics: 'Analíticas',
  'Script + voice': 'Guion + voz',
  Publish: 'Publicación',
}
const label = (l: string, locale: Locale) => (locale === 'es' ? labelEs[l] ?? l : l)

export const href = (locale: Locale, path: string) => (locale === 'es' ? `/es${path}` : path)

export function Header({ locale, altHref }: { locale: Locale; altHref?: string }) {
  const t = ui[locale]
  const home = href(locale, '/')
  return (
    <header className="site-header">
      <a className="skip" href="#main">
        {locale === 'es' ? 'Ir al contenido' : 'Skip to content'}
      </a>
      <div className="wrap">
        <Link className="brand" href={home}>
          {site.name}
        </Link>
        <nav className="site-nav" aria-label={locale === 'es' ? 'Principal' : 'Main'}>
          <Link href={`${home}#work`}>{t.nav.work}</Link>
          <Link href={`${home}#services`}>{t.nav.services}</Link>
          <Link href={`${home}#experience`}>{t.nav.experience}</Link>
          <Link href={`${home}#contact`}>{t.nav.contact}</Link>
          <a className="lang" href={altHref ?? t.switchHref} hrefLang={locale === 'es' ? 'en' : 'es'}>
            {t.switchLang}
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Contact({ locale }: { locale: Locale }) {
  const t = ui[locale]
  return (
    <>
      <section className="contact" id="contact">
        <div className="wrap">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactBody}</p>
          <a className="email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <div className="links">
            <a href={site.fiverr}>Fiverr</a>
            <a href={site.github}>GitHub</a>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="wrap">
          © 2026 {site.name}. {t.footer}
        </div>
      </footer>
    </>
  )
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = ui[locale]
  return (
    <>
      <Header locale={locale} />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="status">
                <span className="dot" aria-hidden="true" />
                {t.status}
              </p>
              <h1>{t.heroTitle}</h1>
              <p className="lead">{t.heroBody}</p>
              <p className="meta">{t.heroMeta}</p>
              <div className="actions">
                <a className="btn primary" href="#work">
                  {t.ctaWork}
                </a>
                <a className="btn ghost" href={site.fiverr}>
                  {t.ctaHire}
                </a>
                <a className="btn ghost" href={`mailto:${site.email}`}>
                  {t.ctaEmail}
                </a>
              </div>
            </div>
            <figure className="portrait">
              <img src="/daniel.jpg" alt={t.photoAlt} width={432} height={432} />
              <figcaption>
                <b>{site.name}</b>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="clients" aria-labelledby="clients-title">
          <div className="wrap">
            <h2 id="clients-title">{t.clientsTitle}</h2>
            <ul style={{ display: 'contents' }}>
              {clients[locale].map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="work">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.workTitle}</h2>
              <p>{t.workIntro}</p>
            </div>
            <ul className="work-list">
              {projects.map((p) => (
                <WorkItem key={p.slug} p={p} locale={locale} />
              ))}
            </ul>
          </div>
        </section>

        <section className="section oss" id="open-source">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.ossTitle}</h2>
            </div>
            <div className="oss-list">
              {openSource.map((o) => (
                <article className="oss-grid" key={o.name}>
                  <div>
                    <h3>
                      <a href={o.url}>{o.name}</a>
                    </h3>
                    <p>{o.body[locale]}</p>
                    <pre>
                      <code>{o.command}</code>
                    </pre>
                    <a href={o.url}>{t.ossLink}</a>
                  </div>
                  <a href={o.url} className="oss-shot">
                    <img src={o.image} alt={o.imageAlt[locale]} width={o.size[0]} height={o.size[1]} loading="lazy" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.servicesTitle}</h2>
              <p>{t.servicesIntro}</p>
            </div>
            <div className="services">
              {services.map((s) => (
                <article className="service" key={s.url}>
                  <h3>{s.title[locale]}</h3>
                  <p>{s.body[locale]}</p>
                  <div className="price">
                    <b>
                      {t.from} ${s.price}
                    </b>
                    <a href={s.url}>{t.viewGig}</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="wrap">
            <div className="section-head">
              <h2>{t.experienceTitle}</h2>
            </div>
            <ol className="timeline">
              {experience.map((e) => (
                <li key={e.company}>
                  <div className="period">{e.period}</div>
                  <div>
                    <h3>{e.company}</h3>
                    <div className="role">{e.role[locale]}</div>
                    <p className="body">{e.body[locale]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Contact locale={locale} />
    </>
  )
}

function WorkItem({ p, locale }: { p: Project; locale: Locale }) {
  const t = ui[locale]
  const link = href(locale, `/work/${p.slug}/`)
  const top = p.results[0]
  return (
    <li className="work-item">
      <Link className="shot" href={link} tabIndex={-1} aria-hidden="true">
        <img src={p.cover} alt="" width={1024} height={768} loading="lazy" />
      </Link>
      <div>
        <h3 className="work-name">
          <Link href={link}>{p.name}</Link>
        </h3>
        <p className="work-context">{p.context[locale]}</p>
        <p className="work-tagline">{p.tagline[locale]}</p>
        <p className="work-result">
          <strong>{top.value}</strong>
          <span>{top.label[locale]}</span>
        </p>
        <Link className="more" href={link}>
          {t.readCase}
        </Link>
      </div>
    </li>
  )
}

export function CasePage({ slug, locale }: { slug: string; locale: Locale }) {
  const t = ui[locale]
  const i = projects.findIndex((x) => x.slug === slug)
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]
  const alt = locale === 'es' ? `/work/${p.slug}/` : `/es/work/${p.slug}/`
  return (
    <>
      <Header locale={locale} altHref={alt} />
      <main id="main">
        <section className="case-hero">
          <div className="wrap">
            <Link className="back" href={href(locale, '/#work')}>
              {t.back}
            </Link>
            <h1>{p.name}</h1>
            <p className="tagline">{p.tagline[locale]}</p>
            <dl className="facts">
              <div>
                <dt>{t.context}</dt>
                <dd>{p.context[locale]}</dd>
              </div>
              <div>
                <dt>{t.year}</dt>
                <dd>{p.year}</dd>
              </div>
              <div>
                <dt>{t.stack}</dt>
                <dd>{p.stack.join(', ')}</dd>
              </div>
            </dl>
          </div>
        </section>
        <div className="wrap">
          <img className="case-cover" src={p.cover} alt={`${p.name}`} width={1024} height={768} />
          <div className="case-body">
            <h2>{t.problem}</h2>
            <div>
              <p className="problem">{p.problem[locale]}</p>
            </div>

            <h2>{t.built}</h2>
            <div>
              <ul className="built">
                {p.built[locale].map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            <h2>{t.architecture}</h2>
            <div>
              <ol className="flow">
                {p.architecture.map((a) => (
                  <li key={a.label}>
                    <b>{label(a.label, locale)}</b>
                    <span>{a.note[locale]}</span>
                  </li>
                ))}
              </ol>
            </div>

            <h2>{t.results}</h2>
            <div className="results">
              {p.results.map((r) => (
                <div key={r.value + r.label.en}>
                  <strong>{r.value}</strong>
                  <span>{r.label[locale]}</span>
                </div>
              ))}
            </div>

            {p.gallery.length > 1 && (
              <>
                <h2>{t.gallery}</h2>
                <div className="gallery">
                  {p.gallery.slice(1).map((g) => (
                    <img key={g} src={g} alt={`${p.name}`} width={1024} height={768} loading="lazy" />
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="next-case">
            <span>{t.next}</span>
            <Link href={href(locale, `/work/${next.slug}/`)}>{next.name}</Link>
          </div>
        </div>
      </main>
      <Contact locale={locale} />
    </>
  )
}

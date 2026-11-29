import { learningGoals, learningPrinciples, services } from '../../../content/site'

export function ApproachSection() {
  return (
    <section className="approach section-wrap section-pad" id="metodo" aria-labelledby="approach-title">
      <div className="section-heading section-heading--center">
        <p className="eyebrow">Inglés que se usa</p>
        <h2 id="approach-title">Menos memorizar.<br /><em>Más animarte a hablar.</em></h2>
        <p>Te acompaño a pensar cada vez más en inglés, soltarte al hablar y sentirte en tu elemento. Empezamos por tu objetivo y construimos desde conversaciones reales.</p>
      </div>
      <div className="approach__grid">
        {learningPrinciples.map((principle, index) => (
          <article className="principle-card" key={principle.title}>
            <span className="principle-card__number">0{index + 1}</span>
            <span className="principle-card__check" aria-hidden="true">✓</span>
            <h3>{principle.title}</h3><p>{principle.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ServicesSection() {
  return (
    <section className="services section-pad" id="servicios" aria-labelledby="services-title">
      <div className="section-wrap">
        <div className="section-heading section-heading--split">
          <div><p className="eyebrow">Un plan para ti</p><h2 id="services-title">Tu objetivo marca<br /><em>el camino.</em></h2></div>
          <p>Conversaciones 100% personalizadas para alcanzar tu objetivo. Cada propuesta es online y se adapta a tu punto de partida.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card__topline">
                <span className="service-card__number">{service.number}</span>
                <span className="service-card__icon" aria-hidden="true">
                  {service.icon === 'person' ? (
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.4-3.5 3.2-5.5 7-5.5s6.6 2 7 5.5" /></svg>
                  ) : service.icon === 'briefcase' ? (
                    <svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></svg>
                  ) : service.icon}
                </span>
              </div>
              <h3>{service.title}</h3><p>{service.description}</p>
              <div className="service-card__footer"><span>{service.detail}</span><a href="#contacto" aria-label={`Consultar por ${service.title}`}><span aria-hidden="true">↗</span></a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function GoalsSection() {
  return (
    <section className="goals section-pad" aria-labelledby="goals-title">
      <div className="section-wrap goals__inner">
        <div className="goals__intro"><p className="eyebrow eyebrow--light">Tu inglés, tus razones</p><h2 id="goals-title">¿Qué te gustaría<br /><em>lograr con tu inglés?</em></h2><p>No hay una sola forma de aprender. Por eso, cada clase se adapta a tu nivel y a tus objetivos.</p></div>
        <div className="goal-grid">
          {learningGoals.map((goal, index) => (
            <article className={`goal-card goal-card--${index + 1}`} key={goal.title}>
              <span className="goal-card__icon" aria-hidden="true">{goal.icon}</span><h3>{goal.title}</h3><p>{goal.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section className="about section-wrap section-pad" id="profesora" aria-labelledby="about-title">
      <div className="about__quote" aria-hidden="true">“</div>
      <div className="about__copy"><p className="eyebrow">Un espacio para empezar</p><h2 id="about-title">Todo experto fue alguna vez <em>principiante.</em></h2><p>Te ayudo a soltarte y hablar inglés con menos miedo a equivocarte. Las correcciones te muestran qué ya lograste y qué puedes practicar para seguir creciendo.</p><a className="text-link" href="#contacto">Conversemos sobre tu objetivo <span aria-hidden="true">→</span></a></div>
      <div className="about__badge" aria-label="Clases online en inglés y español"><span aria-hidden="true">◎</span><strong>Online</strong><small>English · Español</small></div>
    </section>
  )
}

import { brand } from '../../../content/site'
import { getWhatsAppUrl } from '../../../config/contact'
import { WhatsAppIcon } from './WhatsAppIcon'

export function HeroSection() {
  const whatsappUrl = getWhatsAppUrl()
  return (
    <section className="hero section-wrap" id="inicio" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow"><span className="status-dot" /> {brand.eyebrow}</p>
        <h1 id="hero-title">Da el próximo paso en inglés, <em>con confianza.</em></h1>
        <p className="hero__lead">Clases personalizadas para tu nivel y tu meta: conversaciones reales, inglés para el trabajo y práctica desde el primer día.</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#servicios">Encuentra tu clase <span aria-hidden="true">→</span></a>
          {whatsappUrl ? (
            <a className="button button--whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
          ) : (
            <a className="button button--text" href="#agenda">Ver disponibilidad <span aria-hidden="true">↓</span></a>
          )}
        </div>
        <ul className="hero__facts" aria-label="Características de las clases">
          <li>Niveles A1—B2</li><li>Online</li><li>Español e inglés</li><li>Conversacional</li>
        </ul>
      </div>
      <div className="hero__visual">
        <div className="hero__sun" aria-hidden="true" />
        <div className="portrait-frame">
          <img className="portrait-frame__image" src="/images/vero-classroom.jpeg" alt="Vero, profesora de inglés, en su espacio de estudio con una chaqueta lila." width="1254" height="1254" fetchPriority="high" />
        </div>
        <div className="portrait-note"><span className="portrait-note__icon" aria-hidden="true">✳</span><span>Aprendemos,<br />crecemos juntos</span></div>
        <span className="hero__orbit hero__orbit--one" aria-hidden="true">hello!</span>
        <span className="hero__orbit hero__orbit--two" aria-hidden="true">¡hola!</span>
      </div>
      <a className="hero__scroll" href="#metodo"><span>Desliza para descubrir</span><span aria-hidden="true">↓</span></a>
    </section>
  )
}

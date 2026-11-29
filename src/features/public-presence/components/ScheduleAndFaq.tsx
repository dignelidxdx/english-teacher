import { getCalendarBookingUrl, getCalendarEmbedUrl, getWhatsAppUrl } from '../../../config/contact'
import { frequentlyAskedQuestions } from '../../../content/site'
import { WhatsAppIcon } from './WhatsAppIcon'

export function AvailabilitySection() {
  const calendarUrl = getCalendarEmbedUrl()
  const bookingUrl = getCalendarBookingUrl()
  const whatsappUrl = getWhatsAppUrl()
  const intro = calendarUrl
    ? 'Revisa la disponibilidad para clases online y elige un momento para conversar sobre tu objetivo.'
    : bookingUrl
      ? 'Consulta los horarios disponibles y reserva tu clase online desde Google Calendar.'
      : 'En este espacio podrás consultar los horarios disponibles para clases online.'

  return (
    <section className="availability section-pad" id="agenda" aria-labelledby="availability-title">
      <div className="section-wrap availability__layout">
        <div className="availability__copy">
          <p className="eyebrow">Tu próxima conversación</p>
          <h2 id="availability-title">Un horario que<br /><em>te quede bien.</em></h2>
          <p>{intro}</p>
          {whatsappUrl ? <a className="button button--whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Preguntar por WhatsApp <span aria-hidden="true">↗</span></a> : bookingUrl && <a className="button button--primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">Ver horarios y reservar <span aria-hidden="true">↗</span></a>}
        </div>
        <div className="calendar-card">
          {calendarUrl ? (
            <iframe className="calendar-card__frame" src={calendarUrl} title="Agenda de disponibilidad para clases de inglés" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
          ) : bookingUrl ? (
            <div className="calendar-pending" role="group" aria-label="Agenda de reservas de Google Calendar">
              <span className="calendar-pending__icon" aria-hidden="true">◷</span>
              <p className="eyebrow">Agenda online</p>
              <h3>Encuentra un horario para ti.</h3>
              <p>Consulta los horarios disponibles y reserva tu clase en la página segura de Google Calendar.</p>
              <a className="button button--primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">Abrir agenda de reservas <span aria-hidden="true">↗</span></a>
            </div>
          ) : (
            <div className="calendar-pending" role="status">
              <span className="calendar-pending__icon" aria-hidden="true">◷</span>
              <p className="eyebrow">Agenda online</p>
              <h3>La disponibilidad se publicará aquí.</h3>
              <p>Cuando la agenda esté lista, podrás consultar los horarios disponibles en este espacio.</p>
              {whatsappUrl && <a className="text-link whatsapp-text-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Consultar mientras tanto <span aria-hidden="true">↗</span></a>}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function FaqSection() {
  const calendarUrl = getCalendarEmbedUrl()
  const bookingUrl = getCalendarBookingUrl()
  const whatsappUrl = getWhatsAppUrl()
  const availabilityAnswer = calendarUrl
    ? 'Los horarios actualizados aparecen en la agenda online de esta página.'
    : bookingUrl
      ? 'Puedes consultar los horarios y reservar desde la página de Google Calendar.'
    : whatsappUrl
      ? 'Escríbeme por WhatsApp y coordinamos un horario.'
      : 'La agenda de disponibilidad está en preparación. Los horarios aparecerán aquí cuando estén confirmados.'

  return (
    <section className="faq section-wrap section-pad" id="preguntas" aria-labelledby="faq-title">
      <div className="faq__intro">
        <p className="eyebrow">Lo que quieres saber</p>
        <h2 id="faq-title">Preguntas<br /><em>frecuentes.</em></h2>
        <p>Una buena decisión empieza con información clara.</p>
      </div>
      <div className="faq__list">
        {frequentlyAskedQuestions.map((item, index) => (
          <details className="faq-item" key={item.question} open={index === 0}>
            <summary><span>{item.question}</span><span className="faq-item__icon" aria-hidden="true">+</span></summary>
            <p>{item.question === '¿Cómo consulto los horarios disponibles?' ? availabilityAnswer : item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function ContactSection() {
  const whatsappUrl = getWhatsAppUrl()
  const bookingUrl = getCalendarBookingUrl()
  return (
    <section className="contact section-pad" id="contacto" aria-labelledby="contact-title">
      <div className="section-wrap contact__card">
        <div>
          <p className="eyebrow eyebrow--light">Tu siguiente paso</p>
          <h2 id="contact-title">Hablemos de lo que te gustaría <em>lograr.</em></h2>
          <p>Cuéntame qué te gustaría lograr con tu inglés y te ayudo a elegir la clase que mejor se adapte a ti.</p>
        </div>
        {whatsappUrl ? (
          <a className="button button--whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
        ) : bookingUrl ? (
          <a className="button button--primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">Reservar una clase <span aria-hidden="true">↗</span></a>
        ) : (
          <p className="contact__setup" role="status">La agenda de reservas estará disponible aquí cuando terminemos de configurarla.</p>
        )}
        <span className="contact__star contact__star--one" aria-hidden="true">✳</span>
        <span className="contact__star contact__star--two" aria-hidden="true">✧</span>
      </div>
    </section>
  )
}

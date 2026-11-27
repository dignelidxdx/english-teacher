import { brand } from '../../../content/site'
import { getCalendarBookingUrl, getWhatsAppUrl } from '../../../config/contact'

const navigation = [
  { href: '#servicios', label: 'Clases' },
  { href: '#metodo', label: 'Mi enfoque' },
  { href: '#profesora', label: 'Sobre mí' },
  { href: '#preguntas', label: 'Preguntas' },
]

export function SiteHeader() {
  const whatsappUrl = getWhatsAppUrl()
  const calendarUrl = getCalendarBookingUrl()
  const contactUrl = whatsappUrl ?? calendarUrl ?? '#agenda'
  return (
    <header className="site-header">
      <a className="wordmark" href="#inicio" aria-label={`${brand.name}, inicio`}>
        <svg className="wordmark__sparkle" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1v8m0 6v8M1 12h8m6 0h8M4.2 4.2l4.1 4.1m7.4 7.4 4.1 4.1m0-15.6-4.1 4.1m-7.4 7.4-4.1 4.1" /></svg>
        <span>inglés <em>con confianza</em></span>
      </a>
      <nav className="site-nav" aria-label="Navegación principal">
        {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <a className="button button--small button--nav" href={contactUrl} target={contactUrl.startsWith('https://') ? '_blank' : undefined} rel={contactUrl.startsWith('https://') ? 'noopener noreferrer' : undefined}>{calendarUrl && !whatsappUrl ? 'Reservar' : 'Hablemos'} <span aria-hidden="true">↗</span></a>
    </header>
  )
}

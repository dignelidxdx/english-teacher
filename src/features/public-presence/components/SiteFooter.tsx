import { brand } from '../../../content/site'

export function SiteFooter() {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark wordmark--footer" href="#inicio"><svg className="wordmark__sparkle" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1v8m0 6v8M1 12h8m6 0h8M4.2 4.2l4.1 4.1m7.4 7.4 4.1 4.1m0-15.6-4.1 4.1m-7.4 7.4-4.1 4.1" /></svg><span>inglés con <em>Vero</em></span></a>
      <p>Clases online para avanzar a tu ritmo.</p>
      <a className="back-to-top" href="#inicio" aria-label="Volver arriba" title="Volver arriba"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6" /></svg></a>
      <small>© {new Date().getFullYear()} {brand.name}. Derechos reservados para Digneli Dávila.</small>
    </footer>
  )
}

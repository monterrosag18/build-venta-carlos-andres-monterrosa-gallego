import '../index.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section company-info">
            <h3 className="footer-title">TechStore</h3>
            <p className="footer-description">
              Tu tienda de confianza para productos tecnológicos de última generación. Calidad garantizada y los mejores precios del mercado.
            </p>
            <div className="contact-info">
              <p><span className="contact-icon">📞</span> (555) 987-6543</p>
              <p><span className="contact-icon">✉️</span> info@techstore.com</p>
              <p><span className="contact-icon">📍</span> Centro Comercial Tech Plaza</p>
            </div>
          </div>
          
          <div className="footer-section categories">
            <h3 className="footer-title">Categorías</h3>
            <ul className="footer-links">
              <li><a href="/smartphones">Smartphones</a></li>
              <li><a href="/laptops">Laptops</a></li>
              <li><a href="/tablets">Tablets</a></li>
              <li><a href="/gaming">Gaming</a></li>
              <li><a href="/audio">Audio</a></li>
              <li><a href="/accesorios">Accesorios</a></li>
            </ul>
          </div>
          
          <div className="footer-section support">
            <h3 className="footer-title">Soporte</h3>
            <ul className="footer-links">
              <li><a href="/centro-de-ayuda">Centro de Ayuda</a></li>
              <li><a href="/garantias">Garantías</a></li>
              <li><a href="/devoluciones">Devoluciones</a></li>
              <li><a href="/informacion-de-envio">Información de Envío</a></li>
              <li><a href="/contactar-soporte">Contactar Soporte</a></li>
            </ul>
          </div>
          
          <div className="footer-section social">
            <h3 className="footer-title">Síguenos</h3>
            <div className="social-links">
              <a href="https://instagram.com" className="social-link" aria-label="Instagram">
                📷
              </a>
              <a href="https://facebook.com" className="social-link" aria-label="Facebook">
                📘
              </a>
              <a href="https://linkedin.com" className="social-link" aria-label="LinkedIn">
                📊
              </a>
            </div>
            <div className="newsletter">
              <h4 className="newsletter-title">Recibe Ofertas</h4>
              <p className="newsletter-text">Únete a nuestra lista de correo para recibir ofertas exclusivas</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Tu correo electrónico" className="newsletter-input" />
                <button className="btn btn-primary newsletter-button">Suscribir</button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">© 2025 TechStore. Todos los derechos reservados.</p>
          <div className="footer-bottom-links">
            <a href="/politica-de-privacidad">Política de Privacidad</a>
            <a href="/terminos-y-condiciones">Términos y Condiciones</a>
            <a href="/politica-de-cookies">Política de Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
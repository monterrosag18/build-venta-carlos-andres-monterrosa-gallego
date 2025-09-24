import { useState } from 'react'
import '../index.css'

function Header({ cartItems }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <a href="/">TechStore</a>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li className="nav-item"><a href="/">Inicio</a></li>
            <li className="nav-item"><a href="/productos">Productos</a></li>
            <li className="nav-item"><a href="/ofertas">Ofertas</a></li>
            <li className="nav-item"><a href="/marcas">Marcas</a></li>
            <li className="nav-item"><a href="/soporte">Soporte</a></li>
          </ul>
        </nav>
        
        <div className="header-actions">
          <button className="icon-button search-button" aria-label="Buscar">
            🔍
          </button>
          <button className="icon-button user-button" aria-label="Usuario">
            👤
          </button>
          <button className="icon-button cart-button" aria-label="Carrito">
            🛒 {cartItems.length > 0 && <span className="cart-count">{cartItems.length}</span>}
          </button>
          <button className="menu-toggle" onClick={toggleMenu} aria-label="Menú">
            ☰
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
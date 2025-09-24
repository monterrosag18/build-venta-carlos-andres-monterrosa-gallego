import '../index.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">La Mejor Tecnología al Mejor Precio</h1>
          <p className="hero-subtitle">
            Descubre nuestra amplia selección de productos tecnológicos de última generación. Desde
            smartphones hasta laptops, tenemos todo lo que necesitas para estar conectado.
          </p>
          <div className="hero-buttons">
            <a href="/productos" className="btn btn-primary">Ver Productos</a>
            <a href="/ofertas" className="btn btn-secondary">Ofertas Especiales</a>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1758467700789-d6f49099c884?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZWxlY3Ryb25pY3MlMjBzdG9yZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc1ODU2NDUzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Productos tecnológicos en nuestra tienda" 
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
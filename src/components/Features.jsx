import '../index.css'

function Features() {
  const features = [
    {
      id: 1,
      icon: <img src="https://img.icons8.com/ios-filled/50/0056b3/delivery.png" alt="Envío Gratis" style={{width:32}} />,
      title: 'Envío Gratis',
      description: 'En compras +$50'
    },
    {
      id: 2,
      icon: <img src="https://img.icons8.com/ios-filled/50/0056b3/guarantee.png" alt="Garantía" style={{width:32}} />,
      title: 'Garantía',
      description: '1 año incluido'
    },
    {
      id: 3,
      icon: <img src="https://img.icons8.com/ios-filled/50/0056b3/return-purchase.png" alt="Devoluciones" style={{width:32}} />,
      title: 'Devoluciones',
      description: '30 días'
    }
  ]

  return (
    <section className="features">
      <div className="container features-container">
        {features.map(feature => (
          <div className="feature-card" key={feature.id}>
            <div className="feature-icon">{feature.icon}</div>
            <div className="feature-content">
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features
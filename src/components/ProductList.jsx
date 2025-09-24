import { useState } from 'react'
import '../index.css'

function ProductList({ addToCart }) {
  const [products] = useState([
    {
      id: 1,
      name: 'Smartphone Pro Max',
      category: 'Smartphones',
      price: 899.99,
      originalPrice: 999.99,
      rating: 4.8,
      reviews: 42,
      image: 'https://images.unsplash.com/photo-1627691673558-cf76f304f273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbGFwdG9wJTIwaGVhZHBob25lcyUyMHRlY2h8ZW58MXx8fHwxNzU4NTY0NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 2,
      name: 'Gaming Setup Complete',
      category: 'Gaming',
      price: 1299.99,
      originalPrice: 1499.99,
      rating: 4.9,
      reviews: 35,
      image: 'https://images.unsplash.com/photo-1733945761533-727f49908d70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGNvbXB1dGVyfGVufDF8fHx8MTc1ODQ0MjExM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 3,
      name: 'Wireless Earbuds Pro',
      category: 'Audio',
      price: 199.99,
      originalPrice: 249.99,
      rating: 4.7,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1755182529034-189a6051faae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHMlMjBtb2Rlcm58ZW58MXx8fHwxNzU4NTY0NTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ])

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`star-${i}`} className="star full">★</span>)
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half-star" className="star half">★</span>)
    }
    
    const emptyStars = 5 - stars.length
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>)
    }
    
    return stars
  }

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  return (
    <section className="products section">
      <div className="container">
        <h2 className="section-title">Productos Destacados</h2>
        <p className="section-subtitle">
          Descubre nuestros productos más populares con las mejores ofertas y tecnología de vanguardia
        </p>
        
        <div className="product-grid">
          {products.map(product => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  <div className="stars">{renderStars(product.rating)}</div>
                  <span className="reviews">({product.reviews})</span>
                </div>
                <div className="product-price">
                  <span className="current-price">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="original-price">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>
                <button 
                  className="btn btn-primary add-to-cart"
                  onClick={() => handleAddToCart(product)}
                >
                  Agregar
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="view-all">
          <a href="/productos" className="btn btn-secondary">Ver Todos los Productos</a>
        </div>
      </div>
    </section>
  )
}

export default ProductList
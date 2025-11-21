import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    // Show notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = `${product.name} added to cart!`;
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: #1a1a1a;
      color: #d4af37;
      padding: 1rem 2rem;
      border-radius: 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      z-index: 10000;
      animation: slideIn 0.3s ease;
      font-weight: 500;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  };

  return (
    <div className="suit-card">
      <div className="suit-image">
        {!imageLoaded && <div className="image-placeholder">Loading...</div>}
        <img
          src={product.image}
          alt={product.name}
          onLoad={() => setImageLoaded(true)}
          style={{ display: imageLoaded ? 'block' : 'none' }}
          loading="lazy"
        />
      </div>
      <div className="suit-info">
        <div className="suit-category">{product.category.toUpperCase()} • {product.subcategory.toUpperCase()}</div>
        <h3 className="suit-name">{product.name}</h3>
        {product.rating && (
          <div className="product-rating">
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`star ${star <= Math.round(product.rating) ? 'filled' : ''}`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="rating-value">{product.rating}</span>
            <span className="reviews-count">({product.reviews} reviews)</span>
          </div>
        )}
        <p className="suit-description">{product.description}</p>
        <div className="suit-features">
          {product.features.slice(0, 2).map((feature, index) => (
            <span key={index} className="feature-tag">{feature}</span>
          ))}
        </div>
        <div className="suit-price">${product.price}</div>
        <button className="add-to-cart" onClick={handleAddToCart} disabled={!product.inStock}>
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;


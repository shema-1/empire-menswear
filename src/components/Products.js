import React, { useState } from 'react';
import { products, categories, subcategories } from '../data/products';
import ProductCard from './ProductCard';
import './Products.css';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
    const subcategoryMatch = selectedSubcategory === 'all' || product.subcategory === selectedSubcategory;
    return categoryMatch && subcategoryMatch;
  });

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedSubcategory('all');
  };

  const currentSubcategories = selectedCategory === 'all' 
    ? ['all'] 
    : subcategories[selectedCategory] || ['all'];

  return (
    <section className="suits-section" id="products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Collection</h2>
          <p className="section-subtitle">Discover our range of premium suits, pants, and shorts</p>
        </div>
        
        <div className="filter-section">
          <div className="filter-group">
            <h3>Category</h3>
            <div className="filter-tabs">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
          
          {selectedCategory !== 'all' && (
            <div className="filter-group">
              <h3>Style</h3>
              <div className="filter-tabs">
                {currentSubcategories.map(subcat => (
                  <button
                    key={subcat}
                    className={`filter-btn ${selectedSubcategory === subcat ? 'active' : ''}`}
                    onClick={() => setSelectedSubcategory(subcat)}
                  >
                    {subcat.charAt(0).toUpperCase() + subcat.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="products-count">
          <p>Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}</p>
        </div>

        <div className="suits-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;


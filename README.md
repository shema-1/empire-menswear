# Empire Menswear - Premium Suits, Pants & Shorts Website

A modern, responsive React e-commerce website for a luxury menswear brand specializing in premium suits, pants, and shorts.

## Features

- **React-Based**: Built with React 18 and modern hooks
- **Product Categories**: Suits, Pants, and Shorts with extensive catalog
- **Real Product Images**: High-quality images from Unsplash
- **Advanced Filtering**: Filter by category (Suits/Pants/Shorts) and style (Classic/Modern/Luxury)
- **Shopping Cart**: Full cart functionality with local storage persistence
- **Responsive Design**: Fully responsive design that works on all devices
- **Modern UI**: Clean, elegant interface with premium aesthetics
- **Smooth Animations**: Beautiful scroll animations and transitions
- **Contact Form**: Integrated contact form for customer inquiries

## Product Catalog

- **10 Suits**: Classic, Modern, and Luxury styles
- **8 Pants**: Dress pants, chinos, and luxury options
- **8 Shorts**: Chino shorts, cargo shorts, linen shorts, and more

**Total: 26 Premium Products**

## Technologies Used

- **React 18.2.0**: Modern React with hooks
- **React Context API**: For cart state management
- **CSS3**: Custom styling with CSS Grid and Flexbox
- **Google Fonts**: Playfair Display & Inter
- **Unsplash Images**: Real product photography

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   The app will automatically open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
empire-menswear/
│
├── public/
│   └── index.html          # HTML template
│
├── src/
│   ├── components/         # React components
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── Features.js
│   │   ├── Products.js
│   │   ├── ProductCard.js
│   │   ├── About.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   │
│   ├── context/            # React Context
│   │   └── CartContext.js  # Cart state management
│   │
│   ├── data/               # Data files
│   │   └── products.js     # Product catalog
│   │
│   ├── App.js              # Main App component
│   ├── App.css             # App styles
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
│
├── package.json            # Dependencies
└── README.md               # This file
```

## Features in Detail

### Product Filtering
- Filter by main category: All, Suits, Pants, Shorts
- Filter by style: Classic, Modern, Luxury
- Dynamic filtering with real-time product count

### Shopping Cart
- Add products to cart
- Cart persists in localStorage
- Cart count displayed in navbar
- Quantity management (ready for implementation)

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 968px
- Hamburger menu for mobile navigation
- Optimized images with lazy loading

## Customization

### Adding New Products

Edit `src/data/products.js`:

```javascript
{
  id: 27,
  name: "Your Product Name",
  category: "suits", // or "pants" or "shorts"
  subcategory: "classic", // or "modern" or "luxury"
  price: 999,
  image: "https://your-image-url.com/image.jpg",
  description: "Product description",
  features: ["Feature 1", "Feature 2", "Feature 3"]
}
```

### Changing Colors

Modify CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #1a1a1a;      /* Main dark color */
  --secondary-color: #d4af37;     /* Gold accent color */
  --accent-color: #f5f5f5;        /* Light background */
  /* ... */
}
```

### Updating Content

- Edit component files in `src/components/`
- Modify product data in `src/data/products.js`
- Update styling in component CSS files

## Product Images

All product images are sourced from Unsplash, providing high-quality, professional photography. Images are optimized with:
- Lazy loading for performance
- Responsive sizing
- Proper aspect ratios

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential features to add:

- [ ] Product detail pages with image gallery
- [ ] User authentication
- [ ] Payment integration (Stripe, PayPal)
- [ ] Product reviews and ratings
- [ ] Search functionality
- [ ] Wishlist/Favorites
- [ ] Size selection
- [ ] Checkout process
- [ ] Order tracking
- [ ] Admin panel for managing products
- [ ] Backend API integration
- [ ] Email notifications

## Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (irreversible)

## License

This project is open source and available for personal and commercial use.

## Contact

For questions or support, please use the contact form on the website.

---

**Empire Menswear** - Crafting excellence in men's tailoring since 1990

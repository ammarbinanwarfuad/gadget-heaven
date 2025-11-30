# Gadget Heaven - Project Structure

## 📁 Directory Structure

```
gadget-heaven/
├── public/
│   └── gadget-icon.svg          # Favicon
├── src/
│   ├── components/              # Reusable components
│   │   ├── Layout.jsx          # Main layout wrapper
│   │   ├── Navbar.jsx          # Navigation bar with dynamic styling
│   │   ├── Footer.jsx          # Footer component
│   │   ├── CategorySidebar.jsx # Category filter sidebar
│   │   ├── ProductCard.jsx     # Product card component
│   │   ├── CartItem.jsx        # Cart item component
│   │   ├── WishlistItem.jsx    # Wishlist item component
│   │   └── PurchaseModal.jsx   # Success modal after purchase
│   ├── context/
│   │   └── GadgetContext.jsx   # Global state management
│   ├── data/
│   │   └── products.json       # Product data (12 products)
│   ├── pages/                  # Page components
│   │   ├── Home.jsx           # Home page with products
│   │   ├── ProductDetails.jsx # Individual product page
│   │   ├── Dashboard.jsx      # Cart & Wishlist management
│   │   ├── Statistics.jsx     # Charts and analytics
│   │   ├── About.jsx          # About page
│   │   └── NotFound.jsx       # 404 error page
│   ├── App.jsx                # Main app with routes
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles with Tailwind
├── index.html                 # HTML template
├── package.json               # Dependencies
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── eslint.config.js          # ESLint configuration
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

## 🎯 Key Components Breakdown

### Layout Components
- **Layout.jsx**: Wrapper with Navbar and Footer
- **Navbar.jsx**: Dynamic background (purple on home, white elsewhere)
- **Footer.jsx**: Three-column footer with links

### Product Components
- **ProductCard.jsx**: Displays product in grid
- **CategorySidebar.jsx**: Category filter navigation
- **ProductDetails.jsx**: Full product information page

### Cart/Wishlist Components
- **CartItem.jsx**: Cart item with remove button
- **WishlistItem.jsx**: Wishlist item with add-to-cart button
- **PurchaseModal.jsx**: Success modal after purchase

### Pages
- **Home**: Hero + Categories + Products grid
- **ProductDetails**: Detailed view with add to cart/wishlist
- **Dashboard**: Tabs for Cart and Wishlist management
- **Statistics**: Composed chart (Price vs Product)
- **About**: Company information
- **NotFound**: 404 error page

## 🔧 State Management

### GadgetContext (Context API + LocalStorage)
```javascript
- cart: Array of cart items
- wishlist: Array of wishlist items
- addToCart(product): Add item to cart (max $1000)
- addToWishlist(product): Add item to wishlist (no duplicates)
- removeFromCart(productId): Remove from cart
- removeFromWishlist(productId): Remove from wishlist
- moveToCartFromWishlist(product): Move item from wishlist to cart
- clearCart(): Empty the cart
- sortCartByPrice(): Sort cart by price (descending)
- getTotalPrice(): Calculate total cart price
```

## 📊 Data Structure

### Product Object
```json
{
  "product_id": "P001",
  "product_title": "Apple iPhone 15 Pro Max",
  "product_image": "https://...",
  "category": "Smartphones",
  "price": 1299,
  "description": "...",
  "specification": ["spec1", "spec2", ...],
  "availability": true,
  "rating": 4.8
}
```

## 🎨 Styling

- **TailwindCSS**: Utility-first CSS framework
- **Custom Colors**: 
  - Primary: #9538E2 (Purple)
  - Secondary: #309C08 (Green)
- **Custom Components**: btn-primary, btn-secondary, card
- **Responsive Design**: Mobile-first approach

## 🚀 Features Implemented

✅ Category-based product filtering  
✅ Add to cart with $1000 limit  
✅ Wishlist with duplicate prevention  
✅ Sort cart by price  
✅ Remove items from cart/wishlist  
✅ Move from wishlist to cart  
✅ Purchase modal with navigation  
✅ Toast notifications  
✅ Dynamic page titles  
✅ Dynamic navbar styling  
✅ LocalStorage persistence  
✅ Statistics with charts  
✅ 404 error page  
✅ Responsive design  

## 📦 Dependencies

### Production
- react, react-dom
- react-router-dom (routing)
- react-hot-toast (notifications)
- react-rating-stars-component (ratings)
- recharts (charts)
- react-helmet-async (page titles)

### Development
- vite (build tool)
- tailwindcss (styling)
- eslint (linting)

## 🏃 Getting Started

1. Navigate to project directory:
   ```bash
   cd gadget-heaven
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

4. Open browser to `http://localhost:5173`

## 🎯 Next Steps

1. Install dependencies with `npm install`
2. Run the development server
3. Test all features
4. Deploy to hosting platform (Netlify, Vercel, etc.)
5. Update README with live link

---

**Note**: All requirements from the assignment have been implemented, including challenge tasks!

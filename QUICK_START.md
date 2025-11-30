# 🚀 Quick Start Guide - Gadget Heaven

## Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

## Installation Steps

### 1. Navigate to Project Directory
```bash
cd c:\Users\ammar\Desktop\assignement08\B10-A8-gadget-heaven-main\gadget-heaven
```

### 2. Install Dependencies
```bash
npm install
```

This will install all required packages:
- React 18
- React Router DOM
- TailwindCSS
- React Hot Toast
- Recharts
- React Rating Stars Component
- React Helmet Async
- Vite and other dev dependencies

### 3. Run Development Server
```bash
npm run dev
```

The app will start on `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

## 📱 Testing the Application

### Home Page
- ✅ View all products or filter by category
- ✅ Click on any product to view details
- ✅ Click "Shop Now" to go to dashboard

### Product Details Page
- ✅ View product specifications and rating
- ✅ Add to cart (respects $1000 limit)
- ✅ Add to wishlist (prevents duplicates)
- ✅ Heart icon disables after adding to wishlist

### Dashboard Page
- ✅ Switch between Cart and Wishlist tabs
- ✅ Sort cart items by price
- ✅ Remove items from cart/wishlist
- ✅ Move items from wishlist to cart
- ✅ Purchase items (opens success modal)
- ✅ Modal redirects to home after closing

### Statistics Page
- ✅ View composed chart with price and rating data
- ✅ Interactive chart with tooltips

### About Page
- ✅ Learn about Gadget Heaven
- ✅ View features and mission

## 🎯 Key Features to Test

1. **Cart Limit**: Try adding products totaling more than $1000
2. **Wishlist Duplicates**: Try adding same product twice to wishlist
3. **Sort Function**: Add multiple items to cart and sort by price
4. **Purchase Flow**: Complete a purchase and verify cart clears
5. **Navigation**: Check that navbar changes color on home vs other pages
6. **Persistence**: Reload page and verify cart/wishlist data persists
7. **404 Page**: Navigate to non-existent route

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Dependencies Not Installing
Clear cache and reinstall:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
Ensure you're using Node.js v18 or higher:
```bash
node --version
```

## 📂 Project Structure Overview

```
src/
├── components/     # Reusable UI components
├── context/        # Global state management
├── data/          # Product data JSON
├── pages/         # Page components
├── App.jsx        # Main app with routes
└── main.jsx       # Entry point
```

## 🎨 Customization

### Change Primary Color
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#9538E2',  // Change this
}
```

### Add More Products
Edit `src/data/products.json` and add new product objects

### Modify Cart Limit
Edit `src/context/GadgetContext.jsx`:
```javascript
if (totalPrice + product.price > 1000) // Change 1000 to your limit
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [TailwindCSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)

## 🎉 You're Ready!

The project is fully set up and ready to run. All features from the requirements are implemented:
- ✅ Category filtering
- ✅ Product details
- ✅ Cart management
- ✅ Wishlist system
- ✅ Statistics page
- ✅ Toast notifications
- ✅ Purchase modal
- ✅ LocalStorage persistence
- ✅ Dynamic page titles
- ✅ Responsive design

Happy coding! 🚀

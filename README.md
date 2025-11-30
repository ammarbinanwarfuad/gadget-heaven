# Gadget Heaven ✨

Your go-to destination for the latest and greatest gadgets!

## 🔗 Live Website Link
[Visit Gadget Heaven](#) _(Add your deployed link here)_

## 📄 Requirement Document
[View Requirements](../a.txt)

## ⚛️ React Fundamental Concepts Used

1. **Components** - Modular, reusable UI components (Navbar, Footer, ProductCard, etc.)
2. **JSX** - JavaScript XML syntax for writing component markup
3. **Props** - Passing data between parent and child components
4. **State Management** - Using `useState` hook for local component state
5. **Effect Hook** - Using `useEffect` for side effects and data fetching
6. **Context API** - Global state management for cart and wishlist
7. **React Router** - Client-side routing with nested routes
8. **Conditional Rendering** - Displaying UI based on conditions
9. **Event Handling** - Handling user interactions (clicks, form submissions)
10. **Lists & Keys** - Rendering dynamic lists of data

## 🗄️ Data Handling & Management

This project uses **Context API** combined with **LocalStorage** for state management:

- **Context API**: Provides global state for cart and wishlist across all components
- **LocalStorage**: Persists cart and wishlist data between sessions
- **Custom Hook**: `useGadget()` hook for easy access to cart/wishlist functions

### Key Features of State Management:
- Add/remove items from cart and wishlist
- Cart limit of $1000 (inclusive)
- Prevent duplicate items in wishlist
- Sort cart items by price
- Move items from wishlist to cart
- Persist data across page reloads

## ✨ 5 Key Features

1. **Smart Product Filtering**
   - Browse products by categories (Smartphones, Computers, Smart Watches, etc.)
   - Dynamic filtering using nested routes
   - Smooth category navigation with active state indicators

2. **Advanced Cart Management**
   - $1000 cart limit with real-time validation
   - Sort items by price in descending order
   - Remove individual items
   - Real-time total price calculation
   - Purchase modal with success confirmation

3. **Intelligent Wishlist System**
   - Prevent duplicate items with disabled heart button
   - Move items from wishlist to cart with validation
   - Remove items from wishlist
   - Persistent storage across sessions

4. **Dynamic UI Based on Location**
   - Navbar background changes on home page (purple) vs other pages (white)
   - Active route indication with different styling
   - Responsive design with smooth transitions

5. **Rich Product Details**
   - Comprehensive product information with specifications
   - Star rating display using react-rating-stars-component
   - Availability status badges
   - High-quality product images
   - Add to cart and wishlist functionality

## 🛠️ Technologies Used

- **React 18** - UI library
- **React Router DOM** - Routing
- **TailwindCSS** - Styling
- **React Hot Toast** - Toast notifications
- **Recharts** - Data visualization
- **React Helmet Async** - Dynamic page titles
- **React Rating Stars** - Star ratings
- **Lucide React** - Icons
- **Vite** - Build tool

## 📦 Installation & Setup

1. Clone the repository
```bash
git clone <repository-url>
cd gadget-heaven
```

2. Install dependencies
```bash
npm install
```

3. Run development server
```bash
npm run dev
```

4. Build for production
```bash
npm run build
```

## 🎯 Challenge Tasks Completed

✅ Dynamic navbar background using `useLocation()` hook  
✅ Purchase modal with cart clearing using `useNavigate()` hook  
✅ Dynamic page titles using React Helmet  
✅ Custom favicon  
✅ $1000 cart limit with validation  
✅ Remove items from cart and wishlist  
✅ Move items from wishlist to cart with validation  
✅ Statistics page with Composed Chart (Price vs Product)

## 📱 Pages

- **Home** - Hero banner, category sidebar, product grid
- **Product Details** - Detailed product information with add to cart/wishlist
- **Dashboard** - Cart and Wishlist management with tabs
- **Statistics** - Visual data representation with charts
- **About** - Company information and features
- **404** - Custom error page

## 🎨 Design Highlights

- Modern, clean UI with purple (#9538E2) primary color
- Smooth transitions and hover effects
- Responsive design for all screen sizes
- Consistent spacing and typography
- Accessible color contrasts
- Professional gradient effects

---

Made with ❤️ by Gadget Heaven Team

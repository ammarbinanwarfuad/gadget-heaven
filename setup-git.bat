@echo off
echo Initializing Git repository and creating commits...
echo.

REM Initialize Git repository
git init

REM Commit 1: Initial project setup
git add package.json vite.config.js tailwind.config.js postcss.config.js index.html .gitignore eslint.config.js
git commit -m "Initial project setup with Vite, React, and TailwindCSS configuration"

REM Commit 2: Add main entry files
git add src/main.jsx src/index.css src/App.jsx
git commit -m "Add main entry point and App component with routing setup"

REM Commit 3: Add Context API for state management
git add src/context/GadgetContext.jsx
git commit -m "Implement Context API for cart and wishlist management with localStorage persistence"

REM Commit 4: Add product data
git add src/data/products.json
git commit -m "Add product data with 12 products across 5 categories"

REM Commit 5: Add Layout components
git add src/components/Layout.jsx src/components/Navbar.jsx src/components/Footer.jsx
git commit -m "Create Layout, Navbar with dynamic styling, and Footer components"

REM Commit 6: Add Home page components
git add src/pages/Home.jsx src/components/CategorySidebar.jsx src/components/ProductCard.jsx
git commit -m "Implement Home page with category filtering and product grid"

REM Commit 7: Add Product Details page
git add src/pages/ProductDetails.jsx
git commit -m "Create Product Details page with add to cart and wishlist functionality"

REM Commit 8: Add Dashboard components
git add src/pages/Dashboard.jsx src/components/CartItem.jsx src/components/WishlistItem.jsx
git commit -m "Implement Dashboard with Cart and Wishlist tabs, sort functionality"

REM Commit 9: Add Purchase Modal
git add src/components/PurchaseModal.jsx
git commit -m "Add purchase success modal with navigation to home"

REM Commit 10: Add Statistics page
git add src/pages/Statistics.jsx
git commit -m "Create Statistics page with Recharts composed chart visualization"

REM Commit 11: Add About page
git add src/pages/About.jsx
git commit -m "Add About page with company information and features"

REM Commit 12: Add 404 page
git add src/pages/NotFound.jsx
git commit -m "Implement 404 Not Found page"

REM Commit 13: Add favicon and assets
git add public/gadget-icon.svg
git commit -m "Add custom favicon for the website"

REM Commit 14: Add documentation
git add README.md PROJECT_STRUCTURE.md QUICK_START.md
git commit -m "Add comprehensive project documentation and setup guides"

REM Commit 15: Final touches
git add .
git commit -m "Final project completion with all features implemented"

echo.
echo ✅ Git repository initialized with 15 commits!
echo.
echo To view commit history, run: git log --oneline
echo.
pause

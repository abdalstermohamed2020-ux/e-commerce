# Running Shop - Complete Source Code
# E-commerce Website for Running Gear and Sports Equipment

---

## 📁 Project Structure

```
running-shop/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── Categories.tsx
│   │   ├── Cart.tsx
│   │   └── Footer.tsx
│   ├── context/
│   │   ├── ThemeContext.tsx
│   │   └── CartContext.tsx
│   ├── data/
│   │   └── products.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   └── ProductsPage.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── SPEC.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js

---

## 📄 src/main.tsx

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

---

## 📄 src/App.tsx

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Categories from './components/Categories';
import Cart from './components/Cart';
import Footer from './components/Footer';
import ProductsPage from './pages/ProductsPage';
import HomePage from './pages/HomePage';

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/about" element={
                  <div className="min-h-screen flex items-center justify-center">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white">من نحن</h1>
                  </div>
                } />
                <Route path="/contact" element={
                  <div className="min-h-screen flex items-center justify-center">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white">تواصل معنا</h1>
                  </div>
                } />
              </Routes>
            </main>
            <Footer />
            <Cart />
          </div>
        </BrowserRouter>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;

---

## 📄 src/index.css

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --radius: 0.5rem;
    --color-primary: 24 100% 50%;
    --color-secondary: 217 91% 60%;
    --color-accent: 160 84% 39%;
  }

  * {
    @apply border-slate-200 dark:border-slate-700;
  }

  body {
    @apply bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  html {
    scroll-behavior: smooth;
  }
}

@layer components {
  .btn-primary {
    @apply bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg;
  }

  .btn-secondary {
    @apply border-2 border-orange-500 text-orange-500 px-6 py-3 rounded-xl font-bold hover:bg-orange-500 hover:text-white transition-all duration-300;
  }

  .card {
    @apply bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1;
  }

  .input {
    @apply w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all;
  }
}

@layer utilities {
  /* Custom Animations */
  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fade-in-down {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slide-in-right {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }

  @keyframes slide-in-left {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(0);
    }
  }

  @keyframes bounce-in {
    0% {
      transform: scale(0);
      opacity: 0;
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes scale-pop {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.2);
    }
    100% {
      transform: scale(1);
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-20px);
    }
  }

  @keyframes pulse-ring {
    0% {
      transform: scale(0.8);
      opacity: 1;
    }
    100% {
      transform: scale(1.5);
      opacity: 0;
    }
  }

  /* Animation Classes */
  .animate-fade-in {
    animation: fade-in 0.3s ease-out;
  }

  .animate-fade-in-up {
    animation: fade-in-up 0.5s ease-out forwards;
    opacity: 0;
  }

  .animate-fade-in-down {
    animation: fade-in-down 0.5s ease-out forwards;
    opacity: 0;
  }

  .animate-slide-in-right {
    animation: slide-in-right 0.3s ease-out;
  }

  .animate-slide-in-left {
    animation: slide-in-left 0.3s ease-out;
  }

  .animate-bounce-in {
    animation: bounce-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }

  .animate-scale-pop {
    animation: scale-pop 0.3s ease-out;
  }

  .animate-float {
    animation: float 6s ease-in-out infinite;
  }

  /* Gradient Text */
  .gradient-text {
    @apply bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent;
  }

  /* Glass Effect */
  .glass {
    @apply bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg;
  }

  /* Custom Scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    @apply bg-slate-100 dark:bg-slate-800;
  }

  ::-webkit-scrollbar-thumb {
    @apply bg-slate-300 dark:bg-slate-600 rounded-full;
  }

  ::-webkit-scrollbar-thumb:hover {
    @apply bg-slate-400 dark:bg-slate-500;
  }

  /* Hide scrollbar for Chrome, Safari and Opera */
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  /* Line Clamp */
  .line-clamp-1 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
  }

  .line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .line-clamp-3 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }
}

/* Selection Color */
::selection {
  @apply bg-orange-500 text-white;
}

::-moz-selection {
  @apply bg-orange-500 text-white;
}

---

## 📄 src/data/products.ts

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  rating: number;
  isNew?: boolean;
  isSale?: boolean;
  description: string;
  sizes?: string[];
  colors?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Running Shoes Pro",
    price: 149.99,
    originalPrice: 189.99,
    category: "shoes",
    rating: 4.8,
    isSale: true,
    description: "Premium running shoes with advanced cushioning technology for marathon runners.",
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["#FF5722", "#1E293B", "#FFFFFF"]
  },
  {
    id: 2,
    name: "Compression Socks",
    price: 24.99,
    category: "accessories",
    rating: 4.5,
    description: "Performance compression socks that improve blood circulation during runs.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["#FF5722", "#1E293B", "#10B981"]
  },
  {
    id: 3,
    name: "Running Watch GPS",
    price: 299.99,
    originalPrice: 349.99,
    category: "electronics",
    rating: 4.9,
    isSale: true,
    description: "Advanced GPS watch with heart rate monitor and pace tracking.",
    colors: ["#1E293B", "#FF5722"]
  },
  {
    id: 4,
    name: "Hydration Belt",
    price: 34.99,
    category: "accessories",
    rating: 4.3,
    description: "Lightweight hydration belt with two 10oz bottles for long distance runs.",
    colors: ["#1E293B", "#64748B"]
  },
  {
    id: 5,
    name: "Running Shorts",
    price: 45.99,
    category: "apparel",
    rating: 4.6,
    description: "Breathable running shorts with built-in liner and pocket storage.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#1E293B", "#FF5722", "#10B981"]
  },
  {
    id: 6,
    name: "Performance T-Shirt",
    price: 39.99,
    category: "apparel",
    rating: 4.7,
    isNew: true,
    description: "Moisture-wicking performance t-shirt for maximum comfort.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#FFFFFF", "#1E293B", "#FF5722"]
  },
  {
    id: 7,
    name: "Energy Gel Pack",
    price: 29.99,
    category: "nutrition",
    rating: 4.4,
    description: "Pack of 12 energy gels with caffeine for sustained endurance.",
    colors: ["#FF5722", "#10B981"]
  },
  {
    id: 8,
    name: "Arm Band Phone Holder",
    price: 19.99,
    category: "accessories",
    rating: 4.2,
    description: "Secure arm band holder for your smartphone during workouts.",
    colors: ["#1E293B", "#64748B"]
  },
  {
    id: 9,
    name: "Reflective Vest",
    price: 49.99,
    category: "safety",
    rating: 4.8,
    description: "High-visibility reflective vest for safe night running.",
    colors: ["#FF5722", "#10B981"]
  },
  {
    id: 10,
    name: "Running Cap",
    price: 28.99,
    category: "apparel",
    rating: 4.5,
    isNew: true,
    description: "Lightweight running cap with sweat-wicking band.",
    colors: ["#1E293B", "#FFFFFF", "#FF5722"]
  },
  {
    id: 11,
    name: "Recovery Foam Roller",
    price: 44.99,
    category: "recovery",
    rating: 4.7,
    description: "High-density foam roller for post-run muscle recovery.",
    colors: ["#1E293B", "#64748B"]
  },
  {
    id: 12,
    name: "Wireless Earbuds Sport",
    price: 79.99,
    originalPrice: 99.99,
    category: "electronics",
    rating: 4.6,
    isSale: true,
    description: "Sweat-resistant wireless earbuds with secure fit for running.",
    colors: ["#1E293B", "#FF5722"]
  }
];

export const categories = [
  { id: "shoes", name: "Shoes", icon: "Footprints" },
  { id: "apparel", name: "Apparel", icon: "Shirt" },
  { id: "accessories", name: "Accessories", icon: "Backpack" },
  { id: "electronics", name: "Electronics", icon: "Watch" },
  { id: "nutrition", name: "Nutrition", icon: "Apple" },
  { id: "recovery", name: "Recovery", icon: "Heart" }
];

export const getProductsByCategory = (categoryId: string) => {
  return products.filter(product => product.category === categoryId);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.isSale || product.isNew);
};

export const getProductById = (id: number) => {
  return products.find(product => product.id === id);
};

---

## 📄 src/context/ThemeContext.tsx

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('running-shop-theme');
    if (saved) return saved as Theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('running-shop-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

---

## 📄 src/context/CartContext.tsx

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('running-shop-cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('running-shop-cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product) => {
    setItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeItem = (productId: number) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        openCart,
        closeCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

---

## 📄 src/components/Header.tsx

import React, { useState } from 'react';
import { ShoppingCart, Sun, Moon, Menu, X, Search, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const { totalItems, openCart } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'الرئيسية' },
    { href: '/products', label: 'المنتجات' },
    { href: '/about', label: 'من نحن' },
    { href: '/contact', label: 'تواصل معنا' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-800 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-extrabold text-lg">R</span>
            </div>
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              Running Shop
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="text-slate-600 dark:text-slate-200 hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 sm:w-80">
                  <input
                    type="text"
                    placeholder="البحث عن منتجات..."
                    className="w-full px-4 py-2 pr-10 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                    autoFocus
                    onBlur={() => setIsSearchOpen(false)}
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-slate-600 dark:text-slate-200 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-slate-200 hover:text-orange-500 dark:hover:text-orange-400 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
              aria-label="تبديل المظهر"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* User */}
            <button className="p-2 text-slate-600 dark:text-slate-200 hover:text-orange-500 dark:hover:text-orange-400 transition-colors hidden sm:block">
              <User className="w-5 h-5" />
            </button>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative p-2 text-slate-600 dark:text-slate-200 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-scale-pop">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 dark:text-slate-200"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-700 animate-fade-in">
            <nav className="flex flex-col gap-4">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-slate-600 dark:text-slate-200 hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

---

## 📄 src/components/Hero.tsx

import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-pink-500 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30Z' fill='%23ffffff' fill-opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-pink-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-yellow-300/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-right">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in-up">
              <Zap className="w-4 h-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">خصم يصل إلى 30% على جميع المنتجات</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <span className="block">انطلق</span>
              <span className="block text-yellow-300">بقوة أكبر</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-lg mx-auto lg:mx-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              اكتشف أفضل المعدات والأزياء الرياضية للجري. تسوق الآن واحصل على تجربة تسوق استثنائية مع توصيل مجاني للطلبات فوق 200 ريال.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 hover:text-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                تسوق الآن
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300"
              >
                تصفح المنتجات
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-center">
                <div className="text-3xl font-extrabold text-white">500+</div>
                <div className="text-white/70 text-sm">منتج متوفر</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extrabold text-white">10K+</div>
                <div className="text-white/70 text-sm">عميل سعيد</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extrabold text-white">4.9</div>
                <div className="text-white/70 text-sm">تقييم</div>
              </div>
            </div>
          </div>

          {/* Hero Image / Visual */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-96">
              {/* Main Product Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-float">
                <div className="w-56 h-56 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full flex items-center justify-center shadow-2xl">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-2">👟</div>
                    <div className="text-sm font-bold">RUNNING SHOES PRO</div>
                    <div className="text-yellow-300 text-lg font-extrabold">$149</div>
                  </div>
                </div>
              </div>

              {/* Floating Product Cards */}
              <div className="absolute top-4 right-8 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl flex items-center justify-center text-3xl mb-2">
                  ⌚
                </div>
                <div className="text-xs font-bold text-slate-700">GPS Watch</div>
                <div className="text-orange-500 font-bold">$299</div>
              </div>

              <div className="absolute bottom-8 left-4 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center text-3xl mb-2">
                  🏃
                </div>
                <div className="text-xs font-bold text-slate-700">Running Shorts</div>
                <div className="text-orange-500 font-bold">$45</div>
              </div>

              <div className="absolute top-1/4 left-0 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl flex items-center justify-center text-2xl mb-2">
                  🎧
                </div>
                <div className="text-xs font-bold text-slate-700">Earbuds</div>
                <div className="text-orange-500 font-bold">$79</div>
              </div>

              {/* Running Person Silhouette */}
              <div className="absolute bottom-4 right-1/4 text-8xl opacity-30 animate-pulse">
                🏃‍♂️
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H0Z"
            className="fill-white dark:fill-slate-900"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

---

## 📄 src/components/ProductCard.tsx

import React from 'react';
import { Star, ShoppingCart, Plus } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  const categoryEmojis: Record<string, string> = {
    shoes: '👟',
    apparel: '👕',
    accessories: '🎒',
    electronics: '⌚',
    nutrition: '🍎',
    recovery: '💆',
    safety: '🦺'
  };

  const emoji = categoryEmojis[product.category] || '🏃';

  return (
    <div className="group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Image Container */}
      <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 overflow-hidden">
        {/* Placeholder Product Image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-8xl transform group-hover:scale-110 transition-transform duration-500">
            {emoji}
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full animate-bounce-in">
              جديد
            </span>
          )}
          {product.isSale && (
            <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full animate-bounce-in">
              تخفيض
            </span>
          )}
        </div>

        {/* Quick Add Button */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-white text-orange-600 px-6 py-3 rounded-xl font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-orange-500 hover:text-white"
          >
            <Plus className="w-5 h-5" />
            أضف للسلة
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <div className="text-xs text-orange-500 font-medium mb-1 uppercase tracking-wider">
          {product.category}
        </div>

        {/* Name */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating)
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-slate-300 dark:text-slate-600'
              }`}
            />
          ))}
          <span className="text-sm text-slate-500 dark:text-slate-400 mr-2">
            ({product.rating})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-extrabold text-orange-600 dark:text-orange-400">
            {product.price.toFixed(2)} $
          </span>
          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">
              {product.originalPrice.toFixed(2)} $
            </span>
          )}
        </div>
      </div>

      {/* Mobile Add Button */}
      <div className="lg:hidden p-4 pt-0">
        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors"
        >
          <ShoppingCart className="w-5 h-5" />
          أضف للسلة
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

---

## 📄 src/components/ProductGrid.tsx

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { getFeaturedProducts } from '../data/products';

const ProductGrid: React.FC = () => {
  const featuredProducts = getFeaturedProducts();

  return (
    <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
          <div className="text-center sm:text-right">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
              المنتجات المميزة
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              اكتشف أفضل العروض والمنتجات الجديدة
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-bold transition-colors group"
          >
            عرض الكل
            <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;

---

## 📄 src/components/Categories.tsx

import React from 'react';
import { Footprints, Shirt, Backpack, Watch, Apple, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '../data/products';

const Categories: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Footprints: <Footprints className="w-8 h-8" />,
    Shirt: <Shirt className="w-8 h-8" />,
    Backpack: <Backpack className="w-8 h-8" />,
    Watch: <Watch className="w-8 h-8" />,
    Apple: <Apple className="w-8 h-8" />,
    Heart: <Heart className="w-8 h-8" />
  };

  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            تسوق حسب الفئة
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            استكشف مجموعتنا الواسعة من المنتجات الرياضية المصممة خصيصاً للعدائين
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group relative bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300">
                {iconMap[category.icon]}
              </div>

              {/* Name */}
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-orange-500 transition-colors">
                {category.name}
              </h3>

              {/* Arrow */}
              <div className="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <ArrowRight className="w-5 h-5 mx-auto text-orange-500" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;

---

## 📄 src/components/Cart.tsx

import React from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { items, isCartOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in"
        onClick={closeCart}
      />

      {/* Cart Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-slate-800 shadow-2xl z-50 animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-orange-500" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              سلة التسوق
            </h2>
            <span className="px-2 py-1 bg-orange-500 text-white text-sm font-bold rounded-full">
              {items.length}
            </span>
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-24 h-24 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-12 h-12 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                السلة فارغة
              </h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6">
                لم تضف أي منتجات بعد
              </p>
              <button
                onClick={closeCart}
                className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors"
              >
                تصفح المنتجات
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl animate-fade-in"
                >
                  {/* Product Image */}
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    👟
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 dark:text-white truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-orange-500 font-bold mt-1">
                      {item.product.price.toFixed(2)} $
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-600">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-2 text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-3 font-bold text-slate-900 dark:text-white min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-2 text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
            {/* Subtotal */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-600 dark:text-slate-300">المجموع الفرعي</span>
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {totalPrice.toFixed(2)} $
              </span>
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2">
              إتمام الطلب
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Continue Shopping */}
            <button
              onClick={closeCart}
              className="w-full mt-3 py-2 text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors font-medium"
            >
              continue التسوق
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;

---

## 📄 src/components/Footer.tsx

import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { label: 'المنتجات', href: '/products' },
      { label: 'العروض', href: '/products?sale=true' },
      { label: 'التصنيفات', href: '/categories' },
      { label: 'الجديد', href: '/products?new=true' }
    ],
    support: [
      { label: 'تواصل معنا', href: '/contact' },
      { label: 'الأسئلة الشائعة', href: '/faq' },
      { label: 'سياسة الإرجاع', href: '/return-policy' },
      { label: 'تتبع الطلب', href: '/track-order' }
    ],
    company: [
      { label: 'من نحن', href: '/about' },
      { label: 'المدونة', href: '/blog' },
      { label: 'وظائف', href: '/careers' },
      { label: 'الشراكة', href: '/partners' }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  const paymentMethods = [
    { icon: CreditCard, label: 'Visa' },
    { icon: CreditCard, label: 'Mastercard' },
    { icon: CreditCard, label: 'Apple Pay' },
    { icon: CreditCard, label: 'PayPal' }
  ];

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-extrabold text-lg">R</span>
              </div>
              <span className="text-xl font-bold">Running Shop</span>
            </Link>

            <p className="text-slate-400 mb-6 max-w-md">
              وجهتك الأولى لكل ما يتعلق برياضة الجري. نوفر أفضل المعدات والأزياء الرياضية بأفضل الأسعار مع خدمة توصيل سريعة.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-orange-500" />
                <span>الرياض، المملكة العربية السعودية</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-orange-500" />
                <span dir="ltr">+966 50 123 4567</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-orange-500" />
                <span>info@runningshop.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-slate-800 hover:bg-orange-500 rounded-xl flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">المتجر</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-slate-400 hover:text-orange-500 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">الدعم</h3>
            <ul className="space-y-3">
              {footerLinks.support.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-slate-400 hover:text-orange-500 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">الشركة</h3>
            <ul className="space-y-3">
              {footerLinks.company.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-slate-400 hover:text-orange-500 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-12 border-t border-slate-800">
          <div className="bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">اشترك في نشرتنا البريدية</h3>
                <p className="text-slate-400">احصل على أحدث العروض والخصومات الحصرية</p>
              </div>
              <div className="flex w-full md:w-auto gap-3">
                <input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  className="flex-1 md:w-80 px-6 py-3 bg-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button className="px-8 py-3 bg-orange-500 hover:bg-orange-600 rounded-xl font-bold transition-colors whitespace-nowrap">
                  اشتراك
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-slate-400 text-sm">
              © {currentYear} Running Shop. جميع الحقوق محفوظة.
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-4">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="w-12 h-8 bg-slate-800 rounded flex items-center justify-center"
                  title={method.label}
                >
                  <method.icon className="w-6 h-6 text-slate-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

---

## 📄 src/pages/HomePage.tsx

import React from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import Categories from '../components/Categories';

const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      <Categories />
      <ProductGrid />

      {/* Features Section */}
      <section className="py-16 sm:py-20 bg-white dark:bg-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              لماذا تختار Running Shop؟
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              نقدم لك تجربة تسوق استثنائية مع ضمان الجودة والسرعة في التوصيل
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '🚚',
                title: 'توصيل مجاني',
                description: 'لجميع الطلبات فوق 200 ريال'
              },
              {
                icon: '🔄',
                title: 'إرجاع سهل',
                description: 'خلال 30 يوم من الشراء'
              },
              {
                icon: '🔒',
                title: 'دفع آمن',
                description: 'مع أكبر بوابات الدفع'
              },
              {
                icon: '💬',
                title: 'دعم فني',
                description: 'متاح 24/7 عبر المحادثة'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 bg-slate-50 dark:bg-slate-700 rounded-2xl animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              ماذا يقول عملاؤنا
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              آلاف العملاء السعداء يثقون بنا
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'أحمد محمد',
                role: 'عداء محترف',
                content: 'منتجات ممتازة وجودة عالية. شحن سريع وخدمة عملاء رائعة!',
                avatar: '👨'
              },
              {
                name: 'سارة العلي',
                role: 'متدربة رياضية',
                content: 'وجدت كل ما أحتاجه في مكان واحد. الأسعار منافسة جداً.',
                avatar: '👩'
              },
              {
                name: 'خالد الرشيد',
                role: 'مدرب لياقة',
                content: 'أفضل متجر للرياضة على الإنترنت. أنصح به بشدة.',
                avatar: '👨‍🦱'
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-3xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

---

## 📄 src/pages/ProductsPage.tsx

import React, { useState, useMemo } from 'react';
import { Search, Filter, Grid, List, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const ProductsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search
    if (searchQuery) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category === selectedCategory);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result = result.filter(p => p.isNew).concat(result.filter(p => !p.isNew));
        break;
      default:
        // Featured (sale items first)
        result = result.filter(p => p.isSale).concat(result.filter(p => !p.isSale));
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-pink-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            جميع المنتجات
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            اكتشف مجموعتنا الكاملة من معدات الجري والإكسسوارات الرياضية
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="البحث عن منتجات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-white dark:bg-slate-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-3 bg-white dark:bg-slate-800 rounded-xl text-slate-700 dark:text-white"
            >
              <Filter className="w-5 h-5" />
              <span>تصفية</span>
            </button>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-white dark:bg-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="featured">المميزة</option>
              <option value="newest">الأحدث</option>
              <option value="price-low">السعر: من الأقل</option>
              <option value="price-high">السعر: من الأعلى</option>
              <option value="rating">الأعلى تقييماً</option>
            </select>

            {/* View Mode */}
            <div className="hidden sm:flex items-center gap-1 bg-white dark:bg-slate-800 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-orange-500 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-orange-500 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">
                التصنيفات
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-right px-4 py-3 rounded-xl transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  الكل
                </button>
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-right px-4 py-3 rounded-xl transition-colors capitalize ${
                      selectedCategory === category.id
                        ? 'bg-orange-500 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Filters Modal */}
          {showFilters && (
            <>
              <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
                onClick={() => setShowFilters(false)}
              />
              <div className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-800 z-50 lg:hidden animate-slide-in-right p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    التصنيفات
                  </h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="p-2 text-slate-500"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setShowFilters(false);
                    }}
                    className={`w-full text-right px-4 py-3 rounded-xl transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-orange-500 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    الكل
                  </button>
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setShowFilters(false);
                      }}
                      className={`w-full text-right px-4 py-3 rounded-xl transition-colors capitalize ${
                        selectedCategory === category.id
                          ? 'bg-orange-500 text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-4 text-slate-600 dark:text-slate-400">
              عرض {filteredProducts.length} منتج
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  لم يتم العثور على منتجات
                </h3>
                <p className="text-slate-500 dark:text-slate-400">
                  جرب البحث بكلمات مختلفة أو تغيير التصنيف
                </p>
              </div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }>
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;

---

## 📄 Configuration Files

### package.json

{
  "name": "running-shop",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^0.400.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.22.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.18",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.4.0",
    "vite": "^5.4.0"
  }
}

---

### tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

---

### vite.config.ts

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})

---

### tsconfig.json

{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "resolveJsonModule": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}

---

## 🏃‍♂️ About Running Shop

A modern, responsive e-commerce website for running gear and sports equipment. Built with React 18, TypeScript, Tailwind CSS, and Vite.

### Features:
- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Dark/Light Mode Toggle
- ✅ Shopping Cart with persistence
- ✅ Product filtering and search
- ✅ RTL Arabic support
- ✅ Modern animations and transitions

### Tech Stack:
- React 18.3 + TypeScript
- Vite 6.0
- Tailwind CSS 3.4
- React Router 6
- Lucide React Icons

---

Made with ❤️ by MiniMax Agent
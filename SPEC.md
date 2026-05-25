# Running Shop - E-commerce Website Specification

## 1. Concept & Vision

**Running Shop** is a modern, athletic e-commerce store focused on running gear and sports equipment. The website embodies energy, motion, and performance through dynamic visuals and smooth micro-interactions. The shopping experience should feel fast, intuitive, and motivating—like the feeling of a perfect run.

## 2. Design Language

### Aesthetic Direction
- **Style**: Modern athletic with bold typography and energetic accents
- **Mood**: High-performance, professional, motivational
- **Reference**: Premium sports brands like Nike, Asics, or Brooks running stores

### Color Palette
```
Primary:        #FF5722 (Energetic Orange)
Secondary:      #1E293B (Deep Slate - dark mode base)
Accent:         #10B981 (Success Green)
Background:     #F8FAFC (Light) / #0F172A (Dark)
Surface:        #FFFFFF (Light) / #1E293B (Dark)
Text Primary:   #0F172A (Light) / #F1F5F9 (Dark)
Text Secondary: #64748B (Light) / #94A3B8 (Dark)
```

### Typography
- **Headlines**: Inter (Extra Bold 800)
- **Body**: Inter (Regular 400, Medium 500)
- **Accents**: Numbers in Tabular figures for prices

### Spatial System
- Base unit: 4px
- Section padding: 64px (desktop), 32px (mobile)
- Card gaps: 24px
- Border radius: 12px (cards), 8px (buttons), full (avatars)

### Motion Philosophy
- **Entrance**: Fade up with 300ms ease-out, staggered 50ms between items
- **Hover**: Scale 1.02 with 200ms transition
- **Add to cart**: Bounce animation with spring easing
- **Page transitions**: Smooth 400ms fade

### Visual Assets
- **Icons**: Lucide React (consistent stroke width)
- **Product images**: Placeholder with gradient backgrounds simulating product photos
- **Decorative**: Subtle grid patterns, geometric running-related shapes

## 3. Layout & Structure

### Header (Sticky)
- Logo (left)
- Navigation: Home, Products, About, Contact
- Search bar (center)
- Cart icon with badge counter (right)
- Dark/Light mode toggle
- Mobile: Hamburger menu

### Hero Section
- Full-width gradient background (orange to pink)
- Bold headline with animated text
- CTA button to products
- Floating product images

### Featured Products Grid
- 4 columns (desktop), 2 columns (tablet), 1 column (mobile)
- Product cards with hover effects
- Quick add to cart

### Categories Section
- Horizontal scrolling cards
- Icons with category names
- Categories: Shoes, Apparel, Accessories, Electronics, Nutrition

### Newsletter Section
- Email subscription form
- Motivational background

### Footer
- Multi-column layout
- Social links
- Payment method icons
- Copyright

## 4. Features & Interactions

### Product Card
- **Default**: Image, name, price, rating stars
- **Hover**: Slight lift, "Add to Cart" button appears
- **Click**: Opens product modal or navigates to detail
- **Add to Cart**: Bounce animation, cart badge updates

### Shopping Cart
- **Slide-in drawer** from right
- Product list with quantity controls
- Remove item with fade out
- Subtotal calculation
- Checkout button
- Empty state with "Continue Shopping" CTA

### Dark Mode Toggle
- Smooth transition (300ms)
- Persists to localStorage
- Toggle icon animates between sun/moon

### Search
- Expandable search bar
- Real-time filtering of products
- Highlight matching text

### Responsive Behavior
- **Desktop (1280px+)**: Full layout, 4-column grid
- **Tablet (768-1279px)**: Condensed nav, 2-column grid
- **Mobile (<768px)**: Hamburger menu, single column, bottom cart button

## 5. Component Inventory

### Button
- **Variants**: Primary (orange), Secondary (outline), Ghost
- **States**: Default, Hover (darken 10%), Active (scale 0.98), Disabled (opacity 50%)
- **Sizes**: Small (32px), Medium (40px), Large (48px)

### Product Card
- **States**: Default, Hover (lift + show add button), Loading (skeleton)
- **Elements**: Image container, content area, action area

### Cart Item
- **Elements**: Thumbnail, name, price, quantity selector, remove button
- **States**: Default, Updating quantity, Removing (fade out)

### Input
- **Variants**: Text, Search (with icon)
- **States**: Default, Focus (orange ring), Error (red ring + message)

### Badge
- **Variants**: Count (cart items), Status (sale, new)
- **Animation**: Scale pop on change

### Modal/Drawer
- **Backdrop**: Semi-transparent with blur
- **Animation**: Slide in from right (cart), Fade + scale (modals)

## 6. Technical Approach

### Framework
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling

### State Management
- React Context for cart state
- localStorage for cart persistence and theme preference

### Component Structure
```
src/
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── ProductCard.tsx
│   ├── ProductGrid.tsx
│   ├── Categories.tsx
│   ├── Cart.tsx
│   ├── CartItem.tsx
│   ├── Footer.tsx
│   └── ThemeToggle.tsx
├── context/
│   ├── CartContext.tsx
│   └── ThemeContext.tsx
├── data/
│   └── products.ts
├── hooks/
│   └── useLocalStorage.ts
├── App.tsx
└── main.tsx
```

### Data Model
```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  isNew?: boolean;
  isSale?: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
}
```

### Sample Products (12 items)
1. Running Shoes Pro - $149.99
2. Compression Socks - $24.99
3. Running Watch GPS - $299.99
4. Hydration Belt - $34.99
5. Running Shorts - $45.99
6. Performance T-Shirt - $39.99
7. Energy Gel Pack - $29.99
8. Arm Band Phone Holder - $19.99
9. Reflective Vest - $49.99
10. Running Cap - $28.99
11. Recovery Foam Roller - $44.99
12. Wireless Earbuds Sport - $79.99

## 7. Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px
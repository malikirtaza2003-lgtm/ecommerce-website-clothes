# Fashion Circle - Premium E-Commerce Website

A cinematic, Awwwards-level luxury fashion brand e-commerce website built with React, Vite, Tailwind CSS, and Framer Motion.

## Overview

Fashion Circle is a premium contemporary fashion brand website featuring:

- **Cinematic Design**: Dark luxury aesthetic with editorial layouts
- **Scroll Storytelling**: Scroll-triggered animations using Framer Motion
- **Multi-Page Experience**: Home, Shop, Product Detail, About, Contact
- **Premium Components**: Glass-morphic navbar, smooth transitions, hover effects
- **Responsive Design**: Optimized for desktop and mobile experiences
- **Performance**: Optimized animations with `will-change-transform`

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool for fast development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Advanced animation library
- **React Router** - Client-side routing

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── PremiumImage.jsx
│   └── PageTransition.jsx
├── sections/            # Page sections
│   ├── Hero.jsx
│   ├── FeaturedProducts.jsx
│   ├── Collections.jsx
│   ├── BrandStory.jsx
│   ├── ScrollStory.jsx
│   ├── Testimonials.jsx
│   └── CTA.jsx
├── pages/               # Full page components
│   ├── Home.jsx
│   ├── Shop.jsx
│   ├── ProductDetail.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── layouts/            # Layout wrappers
│   └── MainLayout.jsx
├── data/               # Static data
│   └── products.js
├── hooks/              # Custom React hooks
│   └── useScroll.js
├── App.jsx
├── main.jsx
└── index.css

```

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to view the application.

### Build for Production

```bash
npm run build
npm run preview
```

## Design Philosophy

### Dark Luxury Aesthetic
- Background: `bg-zinc-950`
- Text: `text-zinc-50` / `text-zinc-400`
- Borders: `border-zinc-800/50`

### Typography
- Large, elegant headlines
- Light font weights (300-400)
- Wide letter spacing for luxury feel
- Serif-less modern aesthetic

### Spacing & Layout
- Generous whitespace
- Full-width sections with max-width containers
- Consistent padding (py-24, px-6)
- Editorial grid layouts

### Motion Design
- Smooth scroll animations
- Parallax effects on images
- Image zoom on hover
- Fade in/out transitions
- No flashy or over-animated elements

## Key Features

### 1. Cinematic Hero Section
- Full-screen height with sticky scroll effect
- Parallax background image
- Large typography with emotional messaging
- Call-to-action button

### 2. Product Showcase
- Editorial grid layout (not basic e-commerce grid)
- Hover image zoom effects
- Smooth reveal animations on scroll
- Product categories

### 3. Scroll Storytelling
- Scroll-triggered animations using Framer Motion
- Staggered reveals
- Parallax effects
- Opacity and transform transitions

### 4. Premium Product Detail
- Image gallery with thumbnails
- Split screen layout
- Size selection UI
- Add to cart / wishlist buttons
- Related products

### 5. Brand Story & Collections
- Editorial layout with alternating text/image
- Smooth hover effects
- Category-based collection showcase

## Animation System

The site uses Framer Motion for smooth, cinematic animations:

```javascript
// Scroll progress animation
const { scrollYProgress } = useScroll({
  target: ref,
  offset: ['start center', 'end center']
});

const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
const y = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
```

## Responsive Design

- Mobile-first approach
- Reduced animations on mobile for performance
- Touch-optimized buttons
- Flexible grid layouts
- Responsive typography

## Performance Optimization

- `will-change-transform` for animated elements
- Image lazy loading
- Minimal re-renders with proper React patterns
- Optimized CSS with Tailwind
- Smooth scrollbar styling

## Customization

### Colors
Edit the `index.css` and Tailwind config for custom color schemes.

### Products
Update `src/data/products.js` with new product data.

### Images
Replace image URLs with your own product/lifestyle images.

### Routes
Modify `src/App.jsx` to add new pages.

## Browser Support

- Modern browsers (Chrome, Safari, Firefox, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- Shopping cart functionality
- Product filtering and search
- User accounts and wishlist
- Payment integration
- Product reviews and ratings
- Blog/content section

## License

© 2026 Fashion Circle. All rights reserved.

---

**Built with ❤️ for luxury fashion brands**

# Quick Start Guide

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
printing-website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── services/          # Services pages
│   ├── products/          # Products pages
│   ├── portfolio/         # Portfolio pages
│   ├── pricing/           # Pricing page
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   └── quote/             # Quote request page
├── components/            # Reusable components
│   ├── navigation/        # Header & Footer
│   ├── cards/             # Card components
│   └── ui/                # UI components
├── lib/                   # Utilities and data
│   ├── data.ts            # Sample data
│   └── utils.ts           # Helper functions
└── public/                # Static assets
```

## Features Implemented

✅ Multi-page website (not SPA)
✅ All required pages with proper routing
✅ Premium design with animations
✅ 40+ products with individual pages
✅ 30+ portfolio projects
✅ 6 services with detail pages
✅ Interactive pricing calculator
✅ Multi-step quote form
✅ Team member profiles
✅ Testimonials
✅ Responsive design
✅ Framer Motion animations
✅ Premium color scheme

## Pages

- `/` - Homepage with hero, services, products, portfolio, testimonials
- `/services` - Services overview
- `/services/[slug]` - Individual service pages (6 services)
- `/products` - Product catalog with filters
- `/products/[id]` - Individual product pages (40+ products)
- `/portfolio` - Portfolio gallery with filters
- `/portfolio/[id]` - Project case studies (30+ projects)
- `/pricing` - Pricing tiers and calculator
- `/about` - About us with team, story, values
- `/contact` - Contact form and information
- `/quote` - Multi-step quote request form

## Customization

### Colors
Edit `tailwind.config.ts` to change the color scheme. The current scheme uses:
- Primary: Deep Midnight Blue (#1A1A2E)
- Secondary: Vibrant Purple (#6C63FF)
- Accent: Coral Pink (#FF6B9D)
- Gold: Premium Gold (#FFD700)

### Data
Edit `lib/data.ts` to update:
- Services
- Products
- Portfolio projects
- Testimonials
- Team members

## Next Steps

1. Install dependencies: `npm install`
2. Replace placeholder images with real images
3. Connect forms to backend/email service
4. Add Google Maps integration to contact page
5. Set up analytics
6. Configure SEO meta tags
7. Add blog functionality (optional)


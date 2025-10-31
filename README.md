# Gowagr Assessment - Squads Landing Page

A fully responsive landing page implementation for Squads, built with Next.js 16, TypeScript, and Tailwind CSS.

## Overview

This project implements the complete Squads landing page design with:
- Pixel-perfect design implementation
- Fully responsive layout (mobile, tablet, desktop)
- Dynamic player props data from API
- Custom animations and interactions
- SEO optimized

## Features

### Sections Implemented

1. **Hero Section** - Eye-catching hero with animated text and CTA
2. **Win Section** - "Win up to 100X" feature showcase
3. **Player Projections** - Dynamic player stats from API (30 props)
4. **Benefits Section** - "Why the Street F**k with Squads"
5. **Testimonials** - "Words on the Street" social proof
6. **Ecosystem Section** - Purple section with promo cards
7. **Onboarding** - "Start Winning with the Squad" steps
8. **Blog Section** - "Latest from the Gang" news
9. **Footer** - Complete footer with links and social media

### Technical Features

- **Server-Side Rendering** - Data fetched at build time
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **Custom Animations** - Smooth transitions and effects
- **Responsive Design** - Mobile-first approach
- **API Integration** - Dynamic player props data

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## Project Structure

```
gowagr-assessment/
├── app/
│   ├── page.tsx          # Main landing page
│   ├── layout.tsx        # Root layout with metadata
│   └── globals.css       # Global styles and animations
├── components/
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Hero section
│   ├── WinSection.tsx    # Win 100X section
│   ├── PlayerProjections.tsx  # Dynamic player cards
│   ├── BenefitsSection.tsx    # Benefits grid
│   ├── TestimonialsSection.tsx  # User testimonials
│   ├── EcosystemSection.tsx   # Purple promo section
│   ├── OnboardingSection.tsx  # Onboarding steps
│   ├── BlogSection.tsx   # Blog/news section
│   └── Footer.tsx        # Footer with links
├── lib/
│   ├── api.ts           # API service
│   └── types.ts         # TypeScript interfaces
└── public/              # Static assets
```

## API Integration

The player projections section fetches live data from:

```
https://staging-api.squads.game/bet/public-props?marketType=player_shots_on_target&size=30
```

Data is fetched server-side and revalidated every 60 seconds.

## Design Implementation

### Colors

- Primary: `#c4ff3e` (Lime green)
- Secondary: `#ff3ef0` (Magenta)
- Background: `#1a1f2e` (Dark navy)
- Surface: `#262d42` (Card background)
- Accent: `#e8d4ff` (Light purple)

### Typography

- Font Family: Geist Sans
- Headings: Bold/Black weights
- Body: Regular weight
- Handwriting accents: Brush Script MT

### Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting by component
- CSS-in-JS with Tailwind
- Server-side rendering for faster initial load
- API data caching and revalidation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

### Custom Animations

The project includes custom CSS animations:
- `animate-bounce` - Bouncing effect
- `animate-spin-slow` - Slow rotation
- `animate-pulse` - Pulsing opacity
- `animate-scroll` - Horizontal scrolling

### Component Architecture

All components are:
- Server components by default
- Client components marked with 'use client'
- Fully typed with TypeScript
- Self-contained and reusable

## Future Enhancements

Potential improvements:
- Add loading states
- Implement error boundaries
- Add analytics tracking
- Add more animations
- Implement dark/light mode toggle
- Add more interactive elements

## License

This project is created for assessment purposes.

## Contact

For questions or feedback about this implementation, please reach out to the development team.

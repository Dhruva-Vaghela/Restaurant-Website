# Bella Vista Restaurant Website

A modern Next.js restaurant website with Tailwind CSS, interactive menu and reservation pages, a shopping cart flow, theme toggling, and reusable UI components.

## Overview

This project is built as a responsive restaurant experience focused on a premium dining brand called **Bella Vista**. It combines a Next.js frontend with Tailwind CSS styling, a custom component library, and client-side interactivity for reservations, menu browsing, cart management, and account sections.

## Key Features

- Landing page with hero section, featured menu items, about section, and newsletter sign-up
- Interactive menu page with category filtering, dietary filters, search, and sorting
- Reservation flow with date/time selection and contact form
- Shopping cart state using `CartProvider` and a slide-out cart UI
- Checkout flow with order summary, delivery/pickup options, and form validation
- Theme toggle support using `next-themes`
- Reusable UI components built with a Tailwind/Radix-inspired design system
- Placeholder/product pages and account/profile UI for future extension

## Technologies

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- PostCSS
- next-themes
- Radix UI primitives (via custom UI wrappers)
- Lucide icons
- Sonner toast notifications
- class-variance-authority, clsx
- Zod (present in dependencies)

## Project Structure

- `app/`
  - `layout.tsx` – root layout with `ThemeProvider`, `CartProvider`, `Navbar`, and `Footer`
  - `page.tsx` – homepage composition
  - `menu/page.tsx` – interactive menu browsing
  - `reservations/page.tsx` – reservation booking page
  - `products/page.tsx` – products listing page
  - `checkout/page.tsx` – checkout/order flow
  - `profile/page.tsx` – account/profile dashboard
- `components/`
  - `Navbar.tsx`, `Footer.tsx`, `Hero.tsx`, `FeaturedItems.tsx`, `AboutSection.tsx`, `Newsletter.tsx`
  - `CartProvider.tsx` – cart state management
  - `theme-provider.tsx` – theme context wrapper
  - `CartSlideout.tsx`, `AuthModal.tsx`, `MenuItemCard.tsx`, `ProductCard.tsx`, etc.
  - `ui/` – shared UI components and primitives used across the site
- `hooks/`
  - `use-mobile.tsx`, `use-toast.ts` – custom hooks for mobile detection and toast notifications
- `lib/`
  - `utils.ts` – utility helpers
- `styles/`
  - `globals.css` – global styling
- `public/` – static assets and placeholder image references
- `next.config.mjs` – Next.js configuration
- `package.json` – dependencies and scripts
- `tailwind.config.ts` – Tailwind configuration
- `tsconfig.json` – TypeScript configuration

## Routes

- `/` – Homepage
- `/menu` – Menu browsing interface
- `/reservations` – Reservation form
- `/products` – Products listing
- `/checkout` – Checkout flow
- `/profile` – User account/dashboard
- Dynamic routes under `/products/[id]` and `/menu/[id]` are present for item detail pages

## Installation

```bash
cd RestaurantWebsite
pnpm install
```

## Running Locally

```bash
pnpm dev
```

Open `http://localhost:3000` in your browser.

## Build

```bash
pnpm build
```

> Note: `next.config.mjs` is configured to ignore ESLint and TypeScript build errors during production builds.

## Development Notes

- Several pages currently use hard-coded placeholder data for menu items, products, and user/order data.
- The home page and reservation page are the most restaurant-focused views, while product and profile pages include reusable ecommerce-style UI patterns.
- `CartProvider` manages cart state globally and is used by the navbar cart indicator, slide-out cart, and checkout page.
- Theme support is provided by `next-themes` and toggled via `ThemeToggle`.

## Recommended Enhancements

- Replace placeholder images and data with real restaurant menu content
- Add backend/integration for reservations, orders, and user authentication
- Implement proper product/menu item detail pages and server-side data fetching
- Connect the checkout flow with real payment processing

## Scripts

- `pnpm dev` – Start development server
- `pnpm build` – Build production artifacts
- `pnpm start` – Start Next.js production server
- `pnpm lint` – Run linting

## License

This repository does not include a license file. Add one if you plan to publish or share this project publicly.


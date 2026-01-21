# Finance App

Personal Finance & Investing App built with Next.js 14, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (Minimalist design)
- **Zustand** (State management)
- **next-themes** (Dark mode)
- **shadcn/ui** (UI components)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
app/
├── (auth)/          # Auth routes
├── (main)/          # Main app routes
├── layout.tsx       # Root layout
└── page.tsx         # Home page

components/
├── ui/              # Reusable UI components
└── bottom-nav.tsx   # Bottom navigation

stores/             # Zustand stores
lib/                # Utility functions
types/              # TypeScript types
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Type check with TypeScript

## Design Philosophy

This app follows a **minimalist design** approach:
- Clean, simple interface
- Generous whitespace
- Flat design (no shadows)
- Monochrome first, color used sparingly
- Focus on content over decoration

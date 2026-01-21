# TODO - Personal Finance + Investing App

## Tech Stack yang Direkomendasikan

### Core Framework
- **Next.js 14+** (App Router) - React framework untuk web dengan SSR/SSG
- **React 18+** - UI library
- **TypeScript** - Type safety

### Navigation
- **Next.js App Router** - File-based routing (built-in)
- **next/navigation** - Navigation hooks (useRouter, usePathname, dll)

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Reusable component library (recommended, built on Radix UI)
- **Radix UI** - Unstyled, accessible component primitives
- **Framer Motion** - Animations (optional)

### State Management & Storage
- **Zustand** - Lightweight state management (lebih simple dari Redux)
- **localStorage/sessionStorage** - Client-side storage (browser API)
- **React Query (TanStack Query)** - Server state management (jika ada backend API)
- **Next.js Server Actions** - Server-side mutations (jika ada backend)

### Forms & Validation
- **React Hook Form** - Form handling
- **Zod** - Schema validation (recommended, TypeScript-first)

### Charts & Data Visualization
- **Recharts** - Charts library untuk React (web-optimized)
- **Chart.js** dengan **react-chartjs-2** - Alternative untuk charts
- **Tremor** - Dashboard components dengan charts (optional)

### Date & Time
- **date-fns** - Date manipulation dan formatting
- **react-day-picker** - Date picker component
- **react-datepicker** - Alternative date picker

### Icons
- **lucide-react** - Icon library (recommended, modern & lightweight)
- **react-icons** - Alternative (Font Awesome, Material Icons, dll)

### Additional Utilities
- **next/image** - Optimized image component
- **next/font** - Font optimization
- **zod** - Schema validation (sudah disebutkan di Forms)
- **clsx** atau **tailwind-merge** - Conditional className utilities
- **react-hot-toast** - Toast notifications
- **sonner** - Alternative toast library

### PWA & Mobile Support (untuk versi mobile nantinya)
- **next-pwa** - PWA support untuk Next.js
- **Workbox** - Service worker untuk offline support
- **Web App Manifest** - Install sebagai app di mobile

### Development Tools
- **ESLint** - Linting
- **Prettier** - Code formatting
- **TypeScript** - Type checking
- **Next.js DevTools** - Built-in debugging

---

## TODO List - Development Phases

### Phase 1: Project Setup & Foundation ✅
- [x] **Setup Project**
  - [x] Initialize Next.js project dengan TypeScript template (`npx create-next-app@latest`)
  - [x] Install dan konfigurasi dependencies (Tailwind CSS, shadcn/ui, Zustand, dll)
  - [x] Setup folder structure (app, components, hooks, stores, types, utils, lib)
  - [x] Konfigurasi ESLint & Prettier
  - [x] Setup environment variables (.env.local) - .env.example sudah dibuat
  - [x] Konfigurasi Tailwind CSS dan shadcn/ui

- [x] **Setup Navigation**
  - [x] Setup App Router structure (app directory)
  - [x] Buat route groups untuk auth: (auth)/login, (auth)/register, (auth)/forgot-password
  - [x] Buat layout dengan Bottom Navigation (Home, Transactions, Invest, Reports, Settings)
  - [ ] Setup nested routes untuk detail screens - akan dibuat saat diperlukan
  - [x] Konfigurasi navigation types (TypeScript)
  - [x] Setup middleware untuk protected routes (auth guards)

- [x] **Setup UI Foundation**
  - [x] Install dan setup Tailwind CSS
  - [x] Install dan setup shadcn/ui components
  - [x] Buat theme configuration (colors, typography, spacing) di tailwind.config
  - [x] Setup dark mode support (next-themes)
  - [x] Implementasi Style Guide (color palette, typography, spacing system)
  - [x] Setup CSS variables untuk theme colors (untuk dark mode)
  - [x] Buat reusable components (Button, Input, Card) - Modal dan Sheet akan dibuat saat diperlukan
  - [x] Setup responsive design utilities

- [x] **Setup State Management**
  - [x] Install Zustand
  - [x] Setup stores: AuthStore, TransactionStore, AccountStore, BudgetStore, InvestmentStore
  - [x] Setup localStorage untuk persistence
  - [ ] Buat custom hooks untuk state access - akan dibuat saat diperlukan

---

### Phase 2: Authentication ✅
- [x] **Auth Flow**
  - [x] Login Screen (Email, Password, Google OAuth optional - akan ditambahkan nanti)
  - [x] Register Screen (Name, Email, Password)
  - [x] Forgot Password Screen
  - [x] Auth validation dengan React Hook Form + Zod
  - [x] Auth state management (Zustand)
  - [x] Token storage (localStorage via Zustand persist)
  - [x] Auto-login check pada app startup (via AuthGuard dan root page redirect)

---

### Phase 3: Home Dashboard ✅
- [x] **Home Screen Layout**
  - [x] Header dengan greeting dan profile icon
  - [x] Net Worth Summary Card (Cash/Bank + Investment - Debt)
  - [x] This Month Overview Card (Income, Expense, Cashflow)
  - [x] Budget Status Card dengan progress bar dan top 3 kategori
  - [x] Investment Snapshot Card (Portfolio value, P/L, Today change)
  - [x] Recent Activity Section (5 transaksi terakhir)
  - [x] Floating Action Button (FAB) dengan Quick Add Bottom Sheet

- [x] **Quick Add Bottom Sheet**
  - [x] Bottom sheet component (Sheet component)
  - [x] Options: Add Expense, Add Income, Add Transfer, Add Investment
  - [x] Navigate ke form sesuai pilihan

---

### Phase 4: Transactions (Finance) ✅
- [x] **Transaction List Screen**
  - [x] Header dengan filter icon dan date range selector
  - [x] Filter drawer/modal (Type, Account, Category, Date range, Amount range)
  - [x] Transaction list item component (Icon, Category, Account, Date, Amount)
  - [ ] Pull to refresh - akan ditambahkan nanti jika diperlukan
  - [ ] Infinite scroll - akan ditambahkan nanti jika diperlukan

- [x] **Add Transaction Screen**
  - [x] Toggle Expense/Income
  - [x] Amount input (numeric)
  - [x] Category dropdown (dengan icon)
  - [x] Account dropdown
  - [x] Date picker (default: now)
  - [x] Note input
  - [ ] Tags input - akan ditambahkan nanti jika diperlukan
  - [ ] Receipt upload - akan ditambahkan nanti jika diperlukan
  - [x] Form validation
  - [x] Save functionality

- [x] **Transfer Screen**
  - [x] Amount input
  - [x] From account selector
  - [x] To account selector (validation: from ≠ to)
  - [x] Date picker
  - [x] Note input
  - [x] Save functionality

---

### Phase 5: Accounts Management ✅
- [x] **Accounts List Screen**
  - [x] Total balance display
  - [x] Account cards (Name, Balance, Last updated)
  - [x] Add Account button
  - [x] Edit and Delete actions (buttons)

- [x] **Account Detail Screen**
  - [x] Account summary (balance, income, expense)
  - [x] Transaction history (all transactions for account)
  - [x] Edit account button

- [x] **Add/Edit Account Screen**
  - [x] Account name input
  - [x] Type selector (Cash, Bank, E-wallet, Investment)
  - [x] Starting balance input
  - [x] Currency selector (IDR, USD, EUR, SGD, MYR)
  - [x] Save functionality

---

### Phase 6: Budget Feature ✅
- [x] **Budget Overview Screen**
  - [x] Budget total display (bulan ini)
  - [x] Progress bar (spent vs remaining)
  - [x] Budget list per kategori (Category, Spent/Limit, Progress bar)
  - [x] Set Budget button

- [x] **Set Budget Screen**
  - [x] Month selector
  - [x] Add budget per kategori (dynamic form)
  - [x] Budget limit input per kategori
  - [x] Save functionality
  - [x] Display existing budgets for selected month

---

### Phase 7: Bills & Recurring ✅
- [x] **Bills List Screen**
  - [x] Upcoming bills (sorted by due date)
  - [x] Bill item (Name, Amount, Due date, Status: Unpaid/Paid)
  - [x] Add Bill button
  - [x] Mark as paid/unpaid functionality
  - [x] Filter tabs (Upcoming, Paid, All)
  - [x] Days until due / overdue indicator

- [x] **Add/Edit Bill Screen**
  - [x] Bill name input
  - [x] Amount input
  - [x] Category selector
  - [x] Account selector
  - [x] Due date picker
  - [x] Repeat selector (Monthly, Weekly, Custom, None)
  - [x] Reminder selector (7 days, 3 days, 1 day, None)
  - [x] Save functionality

- [x] **Recurring Bills Screen**
  - [x] List recurring bills (repeat !== none)
  - [x] Toggle enable/disable (placeholder)
  - [x] Add recurring button
  - [x] Edit/Delete recurring bills

---

### Phase 8: Investment Features ✅
- [x] **Invest Dashboard Screen**
  - [x] Header dengan search asset
  - [x] Portfolio Summary Card (Total value, Unrealized P/L, Realized P/L)
  - [x] Holdings List (Asset name, Ticker, Units, Avg buy, Current price, P/L)
  - [x] Add Transaction button
  - [ ] Allocation Section (Pie chart) - akan ditambahkan nanti dengan chart library

- [x] **Holdings Detail Screen**
  - [x] Asset header (name, ticker)
  - [x] Current price + daily change
  - [x] Holdings summary (Units, Avg buy, Market value, Unrealized P/L)
  - [x] Tabs: Transactions, Performance, Notes
  - [ ] Mini chart - akan ditambahkan nanti dengan chart library

- [x] **Add Investment Transaction Screen**
  - [x] Type selector (Buy, Sell, Dividend, Fee, Deposit, Withdraw)
  - [x] Asset name dan ticker input
  - [x] Units input
  - [x] Price per unit input
  - [x] Total (auto-calculate)
  - [x] Fee input
  - [x] Date picker
  - [x] Account selector
  - [x] Note input
  - [x] Save functionality

- [x] **Watchlist Screen**
  - [x] Search bar
  - [x] Watchlist assets list (Ticker, Price, Daily change)
  - [x] Remove action
  - [x] Add to watchlist functionality (manual input)

- [ ] **Price Alert Setup Screen**
  - [ ] Akan ditambahkan nanti jika diperlukan

---

### Phase 9: Reports ✅
- [x] **Reports (Finance) Screen**
  - [x] Date range selector
  - [x] Summary cards (Total income, Total expense, Cashflow)
  - [x] Expense by category (Pie chart)
  - [x] Trend expense (Line chart)
  - [x] Top spending table
  - [x] Filter (account)
  - [x] Export button (placeholder, akan diimplementasikan nanti)

- [x] **Reports (Net Worth) Screen**
  - [x] Net worth trend chart (per bulan)
  - [x] Asset breakdown (Cash/Bank, Investment)
  - [x] Liabilities breakdown (placeholder - debt tracking akan ditambahkan nanti)
  - [x] Date range selector

- [x] **Charts Integration**
  - [x] Setup Recharts
  - [x] Pie chart component (expense by category, asset allocation)
  - [x] Line chart component (trend expense, net worth)
  - [x] Responsive chart sizing
  - [x] Dark mode support untuk charts

---

### Phase 10: Settings ✅
- [x] **Settings Screen**
  - [x] Profile section (Edit profile name)
  - [x] Currency & format settings (Currency dan Date format)
  - [x] Categories management (View categories)
  - [x] Accounts management (quick access)
  - [x] Theme toggle (Dark/Light mode)
  - [x] Notification settings (Toggle enable/disable)
  - [x] Security settings (PIN setup dengan validation)
  - [x] Backup & restore (Export/Import data JSON)
  - [x] About section (App version)
  - [ ] Avatar upload - akan ditambahkan nanti jika diperlukan
  - [ ] Terms & Privacy - akan ditambahkan nanti

---

### Phase 11: Polish & Optimization ✅
- [x] **Form Validation** ✅
  - [x] Setup React Hook Form untuk semua forms
  - [x] Validation rules (amount > 0, from ≠ to untuk transfer, dll)
  - [x] Error messages yang user-friendly

- [x] **Smart Defaults** ✅
  - [x] Default account terakhir digunakan (useLastUsed hook)
  - [x] Default kategori terakhir digunakan (useLastUsed hook)
  - [x] Auto-fill tanggal sekarang (sudah di semua forms)
  - [x] Remember user preferences (localStorage)

- [x] **Responsive Design** ✅
  - [x] Adaptive layouts untuk mobile/tablet/desktop (Tailwind breakpoints)
  - [x] Responsive grid layouts (CSS Grid / Flexbox)
  - [x] Touch → Mouse interactions
  - [ ] Bottom nav untuk mobile → Side nav untuk desktop (optional, bisa ditambahkan nanti)
  - [ ] PWA support untuk mobile installation (akan ditambahkan nanti)

- [x] **Performance Optimization** ✅
  - [x] Memoization untuk expensive components (useMemo, useCallback)
  - [x] Lazy loading untuk screens (Suspense di Home)
  - [x] Debounce untuk search inputs
  - [x] Image optimization (next.config.js)
  - [ ] List virtualization (akan ditambahkan jika diperlukan untuk data besar)

- [x] **UX Enhancements** ✅
  - [x] Loading states (LoadingSpinner component, Suspense)
  - [x] Error handling dengan user-friendly messages (FormError, toast)
  - [x] Empty states (EmptyState component, sudah di banyak screens)
  - [x] Success feedback (toast notifications - Sonner)
  - [ ] Pull to refresh (akan ditambahkan nanti jika diperlukan)
  - [ ] Swipe gestures (akan ditambahkan nanti jika diperlukan)

---

### Phase 12: Testing & Deployment
- [ ] **Testing**
  - [ ] Unit tests untuk utilities (Jest/Vitest)
  - [ ] Component tests (React Testing Library)
  - [ ] Integration tests untuk critical flows
  - [ ] Manual testing di berbagai browser (Chrome, Firefox, Safari, Edge)
  - [ ] Mobile browser testing (iOS Safari, Chrome Mobile)
  - [ ] PWA testing (installability, offline support)

- [ ] **Deployment Preparation**
  - [ ] App icons dan favicon
  - [ ] App name dan description
  - [ ] Privacy policy dan terms of service
  - [ ] Build configuration (Next.js production build)
  - [ ] PWA manifest configuration (untuk mobile installation)
  - [ ] Deploy ke hosting (Vercel, Netlify, atau self-hosted)
  - [ ] Domain dan SSL setup

---

## Style Guide & Design System (Minimalist)

### Design Philosophy
- **Less is More**: Fokus pada konten, bukan dekorasi
- **Generous Whitespace**: Spacing yang luas untuk breathing room
- **Flat Design**: Tidak ada shadow atau depth yang berlebihan
- **Monochrome First**: Warna netral sebagai base, accent color sangat terbatas
- **Clean Typography**: Font yang readable dan simple
- **Subtle Interactions**: Animasi minimal dan halus

### Color Palette
- **Neutral Colors (Primary)**
  - Background: `#FFFFFF` (light) / `#0A0A0A` (dark) - Pure white/black
  - Surface: `#FAFAFA` (light) / `#141414` (dark) - Subtle contrast
  - Border: `#E5E5E5` (light) / `#262626` (dark) - Very subtle borders
  - Text Primary: `#000000` (light) / `#FFFFFF` (dark) - Pure black/white
  - Text Secondary: `#737373` (light) / `#A3A3A3` (dark) - Muted text
  - Text Muted: `#A3A3A3` (light) / `#737373` (dark) - Very muted

- **Accent Color (Minimal)**
  - Primary: `#000000` (light) / `#FFFFFF` (dark) - Black/White untuk emphasis
  - Hover: `#171717` (light) / `#FAFAFA` (dark) - Subtle hover state
  - **Note**: Gunakan accent color hanya untuk CTA penting (buttons, links utama)

- **Semantic Colors (Sparse Usage)**
  - Success: `#16A34A` (Green-600) - Hanya untuk income, sangat sparingly
  - Danger: `#DC2626` (Red-600) - Hanya untuk expense, sangat sparingly
  - **Note**: Hindari warna-warna ini kecuali benar-benar diperlukan untuk clarity

### Typography
- **Font Family**
  - Primary: `Inter` (via next/font) - Clean, modern, highly readable
  - Monospace: `Inter` atau `JetBrains Mono` (untuk numbers/currency, optional)
  - **Note**: Satu font family saja untuk konsistensi
  
- **Font Sizes** (Minimal scale)
  - H1: `text-2xl` (24px) - Page titles (tidak lebih besar)
  - H2: `text-xl` (20px) - Section headings
  - H3: `text-lg` (18px) - Subsection headings
  - Body: `text-base` (16px) - Default text
  - Small: `text-sm` (14px) - Secondary text, labels
  - **Note**: Hindari font size yang terlalu besar, fokus pada readability
  
- **Font Weights** (Minimal)
  - Regular: `font-normal` (400) - Default untuk semua text
  - Medium: `font-medium` (500) - Hanya untuk emphasis ringan
  - **Note**: Hindari bold yang berlebihan, gunakan spacing dan hierarchy untuk emphasis

### Spacing System (Generous Whitespace)
- Menggunakan Tailwind spacing scale dengan emphasis pada spacing yang lebih besar
- **Common Patterns**
  - Card padding: `p-6` atau `p-8` (lebih besar dari biasa)
  - Section spacing: `mb-12` atau `mb-16` (generous vertical spacing)
  - Component gap: `gap-6` atau `gap-8` (lebih banyak ruang antar elemen)
  - Container max-width: `max-w-4xl` (896px) - Lebih narrow untuk fokus konten
  - Page padding: `px-6 sm:px-8 lg:px-12` - Generous horizontal padding
  - **Note**: Lebih baik terlalu banyak spacing daripada terlalu sedikit

### Border Radius (Minimal/Sharp)
- Default: `rounded-none` atau `rounded-sm` (2px) - Sharp corners, sangat minimal
- **Note**: Hindari rounded corners yang berlebihan, prefer sharp/clean edges
- Exception: Hanya untuk avatars atau circular elements: `rounded-full`

### Shadows (Flat Design)
- Default: `shadow-none` - No shadows, flat design
- Alternative: `border border-border` - Gunakan border tipis untuk separation
- **Note**: Hindari shadows, gunakan borders atau background color untuk separation

### Breakpoints (Responsive)
- Mobile: `sm:` (640px) - Small tablets, large phones
- Tablet: `md:` (768px) - Tablets
- Desktop: `lg:` (1024px) - Small desktops
- Large Desktop: `xl:` (1280px) - Large desktops
- XL Desktop: `2xl:` (1536px) - Extra large screens

### Component Styling Guidelines (Minimalist)

#### Buttons
- Primary: `bg-black text-white hover:bg-gray-900 dark:bg-white dark:text-black dark:hover:bg-gray-100` - Simple, high contrast
- Secondary: `border border-border hover:bg-surface` - Outlined style
- Ghost: `hover:bg-surface` - Text only, no border
- **Note**: Hindari banyak variant, keep it simple
- Size: `h-11` (default) - Slightly taller untuk better touch target
- Padding: `px-6` - Generous horizontal padding
- Border radius: `rounded-none` atau `rounded-sm` - Sharp atau minimal

#### Cards
- Background: `bg-surface` atau `bg-transparent`
- Border: `border-b border-border` - Hanya bottom border untuk separation
- Padding: `p-6` atau `p-8` - Generous padding
- **Note**: Hindari background yang berbeda, prefer transparent dengan border

#### Inputs
- Height: `h-11` (default) - Taller untuk better UX
- Padding: `px-4 py-3` - Generous padding
- Border: `border-b border-border` - Hanya bottom border (underline style)
- Background: `bg-transparent` - Transparent background
- Focus: `focus:border-black dark:focus:border-white` - Simple focus state
- Error: `border-red-600` - Hanya untuk error state
- **Note**: Minimal styling, fokus pada functionality

#### Typography for Financial Data
- Large amounts: `text-xl` atau `text-2xl` - Tidak terlalu besar
- Font weight: `font-normal` atau `font-medium` - Hindari bold berlebihan
- Currency symbol: `text-text-secondary`
- Positive values: `text-green-600` (sparingly) atau `text-text-primary`
- Negative values: `text-red-600` (sparingly) atau `text-text-primary`
- **Note**: Prefer monochrome, gunakan warna hanya jika benar-benar perlu untuk clarity

### Dark Mode
- Setup menggunakan `next-themes`
- High contrast: Pure black (`#0A0A0A`) dan pure white (`#FFFFFF`)
- Pattern: `bg-white dark:bg-black` - Extreme contrast
- **Note**: Minimalist dark mode = high contrast, tidak ada gray yang berlebihan

### Animation & Transitions (Minimal)
- Default transition: `transition-colors duration-150` - Faster, lebih subtle
- Hover effects: `hover:opacity-80` - Simple opacity change, no scale
- Loading states: Simple spinner atau skeleton dengan `animate-pulse` (subtle)
- Page transitions: None atau sangat subtle fade
- **Note**: Hindari animasi yang berlebihan, keep it functional dan minimal

### Accessibility (Minimalist Approach)
- Color contrast ratio minimum 4.5:1 untuk text (dengan monochrome, ini mudah dicapai)
- Focus states: `outline-2 outline-black dark:outline-white` - Simple, high contrast
- Semantic HTML elements - Tetap penting untuk screen readers
- ARIA labels untuk icon-only buttons - Tetap diperlukan
- Keyboard navigation support - Tetap penting
- **Note**: Minimalist design seharusnya lebih accessible karena lebih simple dan clear

### Icons (Minimal)
- Size: `w-5 h-5` (default) - Consistent size
- Color: `text-text-primary` atau `text-text-secondary` - Monochrome
- Stroke width: `stroke-1.5` atau `stroke-2` - Thin, clean lines
- **Note**: Gunakan icons sparingly, hanya untuk clarity

### Layout Patterns (Clean & Spacious)
- **Container**: `max-w-4xl mx-auto px-6 sm:px-8 lg:px-12` - Narrow, focused
- **Grid**: `grid grid-cols-1 gap-8` - Single column preferred, generous gap
- **Flex**: `flex items-center justify-between gap-6` - More spacing
- **Stack**: `flex flex-col gap-6` - Vertical stacking dengan spacing besar
- **Note**: Prefer single column layout, hindari grid yang kompleks

### Z-Index Scale
- Dropdown: `z-50`
- Sticky header: `z-40`
- Modal overlay: `z-50`
- Modal content: `z-50`
- Toast notifications: `z-100`
- Tooltip: `z-50`

### Minimalist Design Principles
1. **Remove, Don't Add**: Jika ragu, hapus elemen daripada menambah
2. **Whitespace is Content**: Spacing yang besar adalah bagian dari design
3. **One Thing at a Time**: Fokus pada satu elemen utama per section
4. **Monochrome First**: Gunakan warna hanya jika benar-benar perlu
5. **Typography Hierarchy**: Gunakan size dan spacing, bukan weight berlebihan
6. **Flat & Clean**: Hindari shadows, gradients, dan efek visual yang berlebihan
7. **Content Over Decoration**: Konten adalah raja, design adalah pelayan
8. **Consistent Patterns**: Gunakan pattern yang sama di seluruh aplikasi

### Visual Hierarchy (Minimalist)
- **Size**: Gunakan perbedaan size yang subtle untuk hierarchy
- **Spacing**: Gunakan spacing untuk grouping, bukan borders
- **Contrast**: High contrast untuk emphasis (black/white)
- **Position**: Position dan alignment untuk hierarchy
- **Note**: Hindari menggunakan banyak teknik sekaligus, pilih 1-2 saja

---

## Catatan Implementasi

### Folder Structure (Recommended)
```
app/                    # Next.js App Router (routes)
├── (auth)/            # Auth route group
│   ├── login/
│   ├── register/
│   └── forgot-password/
├── (main)/            # Main app route group
│   ├── home/
│   ├── transactions/
│   ├── accounts/
│   ├── budget/
│   ├── bills/
│   ├── invest/
│   ├── reports/
│   └── settings/
├── layout.tsx         # Root layout
└── page.tsx           # Home page
components/            # Reusable components
├── ui/                # shadcn/ui components
├── common/            # Button, Input, Card, etc.
├── charts/            # Chart components
└── forms/             # Form components
lib/                   # Utility libraries
├── utils.ts           # Utility functions (cn, formatCurrency, dll)
└── validations.ts     # Zod schemas
stores/                # Zustand stores
hooks/                 # Custom hooks
types/                 # TypeScript types
constants/             # Constants (categories, colors, etc.)
services/              # API services (jika ada backend)
public/                # Static assets
```

### Prioritas Development
1. **Phase 1-2**: Foundation & Auth (Critical)
2. **Phase 3-4**: Home & Transactions (Core features)
3. **Phase 5-6**: Accounts & Budget (Important)
4. **Phase 7**: Bills & Recurring (Nice to have)
5. **Phase 8**: Investment (Core feature)
6. **Phase 9**: Reports (Important)
7. **Phase 10**: Settings (Important)
8. **Phase 11-12**: Polish & Deploy

---

## Quick Start Commands

```bash
# Install dependencies (jika belum)
npm install

# Run development server
npm run dev
# atau
next dev

# Build untuk production
npm run build

# Start production server
npm start

# Lint & Format
npm run lint
npm run format

# Type checking
npm run type-check
# atau jika menggunakan tsc
npx tsc --noEmit
```

---

## Catatan tentang Versi Mobile

### Strategi Mobile dengan Next.js

Next.js dapat digunakan untuk membuat aplikasi yang dapat diakses di mobile melalui beberapa pendekatan:

1. **PWA (Progressive Web App)** - Recommended untuk versi mobile awal
   - Install sebagai app di home screen (iOS & Android)
   - Offline support dengan service worker
   - Push notifications (dengan Web Notifications API)
   - Native-like experience
   - Setup menggunakan `next-pwa` package

2. **Responsive Web Design**
   - Mobile-first approach dengan Tailwind CSS
   - Touch-optimized UI components
   - Bottom navigation untuk mobile, side navigation untuk desktop

3. **Native Mobile App (Future)**
   - Jika diperlukan native features yang tidak tersedia di web (camera, biometric, dll)
   - Bisa menggunakan React Native atau framework mobile lainnya
   - Atau menggunakan Capacitor/Ionic untuk wrap web app menjadi native

### Rekomendasi Implementasi
- Mulai dengan **PWA** untuk versi mobile pertama
- Gunakan responsive design yang optimal untuk mobile browser
- Jika diperlukan native features di masa depan, bisa dipertimbangkan untuk membuat mobile app terpisah atau menggunakan hybrid solution

---

**Selamat coding! 🚀**

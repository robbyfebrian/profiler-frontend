# 🚀 Profiler - User Management System

<div align="center">

![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1.10-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5.90.2-FF4154?style=for-the-badge&logo=react-query&logoColor=white)

**A modern, scalable, and maintainable user management system built with Clean Architecture principles.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Architecture](#-clean-architecture) • [Getting Started](#-getting-started) • [Documentation](#-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Clean Architecture](#-clean-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Development](#-development)
- [Build & Deploy](#-build--deploy)
- [Documentation](#-documentation)
- [Contributing](#-contributing)

---

## 🎯 Overview

**Profiler** adalah aplikasi web modern untuk manajemen user yang dibangun dengan **Clean Architecture** dan best practices terkini. Aplikasi ini mengintegrasikan **RandomUser API** untuk mendemonstrasikan implementasi real-world dari:

- ✨ Clean Architecture & Separation of Concerns
- 🎨 Modern UI/UX dengan shadcn/ui components
- 🔄 Advanced State Management dengan TanStack Query
- 📱 Fully Responsive Design (Mobile-first)
- ⚡ Lightning-fast dengan Vite
- 🎭 Type-safe development dengan TypeScript
- 🎨 Beautiful gradient sidebar design

---

## ✨ Features

### 👥 User Management
- 📋 **User List** - Paginated list dengan skeleton loading
- 👤 **User Detail** - Comprehensive user profile dengan gradient header
- 🔍 **Search & Filter** - Quick user lookup
- 📱 **Responsive Cards** - Mobile-optimized user cards

### 🎨 UI/UX Excellence
- 🌈 **Gradient Sidebar** - Beautiful blue-to-green gradient
- 💀 **Skeleton Loading** - Smooth loading states everywhere
- 🎭 **Animations** - Subtle transitions & hover effects
- 📱 **Mobile-First** - Perfect on all screen sizes
- 🎨 **Custom Components** - shadcn/ui based components

### 🔧 Technical Features
- ⚡ **Smart Caching** - TanStack Query for optimal performance
- 🔄 **Auto Refetch** - Stale data management (5 min)
- 🎯 **Consistent Data** - Seed-based API integration
- 🛡️ **Type Safety** - Full TypeScript coverage
- 🎨 **Tailwind v4** - Latest styling framework

---

## 🛠 Tech Stack

### Core
- **React 19.1.0** - Latest React with concurrent features
- **TypeScript 5.8.3** - Type-safe development
- **Vite 7.1.7** - Lightning-fast HMR & build
- **React Router 7.6.2** - Client-side routing

### State Management & Data Fetching
- **TanStack Query 5.90.2** - Server state management
- **TanStack Query Devtools** - Debugging tools
- **Axios 1.12.2** - HTTP client with interceptors

### UI Framework & Styling
- **Tailwind CSS 4.1.10** - Utility-first CSS
- **shadcn/ui** - High-quality React components
- **Radix UI** - Accessible component primitives
- **Iconsax React** - Beautiful icon library
- **Lucide React** - Additional icons
- **tw-animate-css** - Animation utilities

### Form & Validation
- **React Hook Form** - Performant form handling
- **Zod 3.25.76** - Schema validation

### Additional Libraries
- **date-fns 4.1.0** - Date manipulation
- **class-variance-authority** - Component variants
- **tailwind-merge** - Merge Tailwind classes

---

## 🏗 Clean Architecture

This project implements **Clean Architecture** principles with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER                       │
│  (React Components - UI/UX, User Interaction)               │
│                                                              │
│  📁 src/pages/          - Page components                   │
│  📁 src/components/     - Reusable UI components            │
│  📁 src/layouts/        - Layout wrappers                   │
└────────────────────────┬────────────────────────────────────┘
                         │ depends on ↓
┌────────────────────────▼────────────────────────────────────┐
│                   CUSTOM HOOKS LAYER                         │
│  (React Query Integration - Data Fetching & Caching)        │
│                                                              │
│  📁 src/hooks/          - Custom React hooks                │
│     ├── use-profile.ts  - User data hooks                   │
│     ├── use-meta.ts     - Page metadata                     │
│     └── use-mobile.ts   - Responsive utilities              │
└────────────────────────┬────────────────────────────────────┘
                         │ depends on ↓
┌────────────────────────▼────────────────────────────────────┐
│                    SERVICE LAYER                             │
│  (Business Logic - API Integration & Data Transformation)   │
│                                                              │
│  📁 src/lib/api/services/                                   │
│     └── profile.ts      - User service (getUsers, etc)      │
└────────────────────────┬────────────────────────────────────┘
                         │ depends on ↓
┌────────────────────────▼────────────────────────────────────┐
│                   HTTP CLIENT LAYER                          │
│  (Axios Configuration - Interceptors & Error Handling)      │
│                                                              │
│  📁 src/lib/api/                                            │
│     ├── axios.ts        - Axios instance & interceptors     │
│     ├── config.ts       - API configuration                 │
│     └── types/          - API response types                │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP Request ↓
┌────────────────────────▼────────────────────────────────────┐
│                   EXTERNAL API                               │
│  (RandomUser API - Third-party Service)                     │
│                                                              │
│  🌐 https://randomuser.me/api/                              │
└─────────────────────────────────────────────────────────────┘
```

### 🎯 Architecture Benefits

1. **Separation of Concerns** - Each layer has a single responsibility
2. **Testability** - Easy to mock and test each layer independently
3. **Maintainability** - Changes in one layer don't affect others
4. **Scalability** - Easy to add new features without breaking existing code
5. **Reusability** - Shared logic in services and hooks

### 📐 Design Patterns Used

- **Repository Pattern** - `use-profile.ts` acts as data repository
- **Dependency Injection** - Services injected into hooks
- **Observer Pattern** - React Query observes data changes
- **Factory Pattern** - Query keys factory for cache management
- **Singleton Pattern** - Single Axios instance
- **Strategy Pattern** - Different service methods for different operations

---

## 📁 Project Structure

```
kirimaja-frontend/
├── 📁 public/                  # Static assets
│   ├── favicon.ico
│   └── images/                 # Image assets
│       ├── company-logo.png
│       └── vespa-tiger.jpg
│
├── 📁 src/
│   ├── 📁 assets/              # React assets
│   │   └── react.svg
│   │
│   ├── 📁 components/          # React components
│   │   ├── 📁 ui/              # shadcn/ui components
│   │   │   ├── button.tsx      # Button component
│   │   │   ├── input.tsx       # Input component
│   │   │   ├── skeleton.tsx    # Skeleton loader
│   │   │   ├── sidebar.tsx     # Sidebar component
│   │   │   ├── sheet.tsx       # Sheet/Modal
│   │   │   ├── tooltip.tsx     # Tooltip
│   │   │   ├── separator.tsx   # Separator
│   │   │   ├── label.tsx       # Label
│   │   │   ├── page.tsx        # Page wrapper
│   │   │   └── index.ts        # Barrel export
│   │   │
│   │   ├── 📁 layouts/         # Layout components
│   │   │   └── authenticated-layout.tsx
│   │   │
│   │   ├── app-sidebar.tsx     # Main sidebar
│   │   └── index.ts
│   │
│   ├── 📁 hooks/               # Custom React hooks
│   │   ├── use-profile.ts      # User data hooks (TanStack Query)
│   │   ├── use-meta.ts         # Page metadata hook
│   │   └── use-mobile.ts       # Responsive hook
│   │
│   ├── 📁 lib/                 # Utilities & configurations
│   │   ├── 📁 api/             # API integration
│   │   │   ├── 📁 services/    # Service layer
│   │   │   │   └── profile.ts  # User service
│   │   │   ├── 📁 types/       # TypeScript types
│   │   │   │   └── user.ts     # User type definitions
│   │   │   ├── axios.ts        # Axios instance
│   │   │   ├── config.ts       # API config
│   │   │   └── index.ts
│   │   │
│   │   ├── 📁 utils/           # Utility functions
│   │   │   ├── error-handler.ts
│   │   │   ├── get-flag-emoji.ts
│   │   │   ├── status-utils.tsx
│   │   │   └── api-error-types.ts
│   │   │
│   │   ├── 📁 validations/     # Zod schemas
│   │   │   ├── profile.ts
│   │   │   └── index.ts
│   │   │
│   │   └── utils.ts            # General utilities
│   │
│   ├── 📁 pages/               # Page components
│   │   ├── 📁 users/           # Users feature
│   │   │   ├── index.tsx       # Users list page
│   │   │   └── 📁 user-detail/
│   │   │       └── index.tsx   # User detail page
│   │   │
│   │   └── 📁 profile/         # Profile feature
│   │       └── index.tsx       # Profile page
│   │
│   ├── App.tsx                 # App component
│   ├── main.tsx                # Entry point
│   ├── index.css               # Global styles
│   └── vite-env.d.ts           # Vite types
│
├── 📄 index.html               # HTML template
├── 📄 package.json             # Dependencies
├── 📄 vite.config.ts           # Vite config
├── 📄 tsconfig.json            # TypeScript config
├── 📄 tailwind.config.js       # Tailwind config
├── 📄 components.json          # shadcn/ui config
├── 📄 eslint.config.js         # ESLint config
└── 📄 README.md                # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 or **yarn** >= 1.22.0

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/kirimaja-frontend.git
   cd kirimaja-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup** (Optional)
   ```bash
   # Create .env file if needed
   cp .env.example .env
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open browser**
   ```
   http://localhost:5175
   ```

---

## 💻 Development

### Available Scripts

```bash
# Development server with HMR
npm run dev

# Type checking
npm run build

# Lint code
npm run lint

# Preview production build
npm run preview
```

### Development Tools

- **TanStack Query Devtools** - Available in development mode
- **React DevTools** - Browser extension for React debugging
- **Vite HMR** - Instant hot module replacement

### Code Style

- **ESLint** - Code linting
- **TypeScript** - Type checking
- **Prettier** - Code formatting (recommended)

---

## 🏗 Build & Deploy

### Build for Production

```bash
npm run build
```

Output will be in `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Deployment Options

- **Vercel** - Recommended (Zero-config)
- **Netlify** - Easy deployment
- **GitHub Pages** - Free hosting
- **Docker** - Containerized deployment

#### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

---

## 📚 Documentation

### Key Concepts

#### 1. TanStack Query Integration

```typescript
// Example: Custom hook with TanStack Query
export const useUsers = (page: number = 1, results: number = 9) => {
  return useQuery({
    queryKey: profileKeys.users(page, results),
    queryFn: () => profileService.getUsers(page, results),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
```

**Features:**
- ✅ Automatic caching
- ✅ Background refetching
- ✅ Stale data management
- ✅ Loading & error states

#### 2. Seed-based Data Consistency

```typescript
// Consistent data with seed
const GLOBAL_SEED = 'profiler';

// Same seed = same users every time
getUsers(page, results, seed: GLOBAL_SEED)
```

#### 3. Gradient Sidebar Design

```tsx
<Sidebar className='bg-gradient-to-tr from-[rgba(37,150,190,1)] to-[rgba(132,197,62,1)]'>
```

#### 4. Skeleton Loading States

```tsx
{isLoading ? (
  <Skeleton className='h-5 w-32' />
) : (
  <span>{user.name}</span>
)}
```

### API Integration

**Base URL:** `https://randomuser.me/api/`

**Endpoints Used:**
- `GET /?page=1&results=9&seed=profiler` - Get users list
- `GET /?seed={userSeed}` - Get profile

### Component Usage

#### Button Component
```tsx
import { Button } from '@/components/ui/button';

<Button variant="default">Click me</Button>
<Button variant="outline">Outline</Button>
<Button variant="gradient">Gradient</Button>
```

#### Skeleton Component
```tsx
import { Skeleton } from '@/components/ui/skeleton';

<Skeleton className="h-4 w-32" />
<Skeleton className="h-10 w-10 rounded-full" />
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards

- Follow TypeScript best practices
- Write meaningful commit messages
- Add JSDoc comments for complex functions
- Maintain Clean Architecture principles

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Huntlaar**
- GitHub: [@huntlaar](https://github.com/huntlaar)

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [TanStack Query](https://tanstack.com/query) - Powerful data synchronization
- [RandomUser API](https://randomuser.me/) - Free user data API
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Vite](https://vitejs.dev/) - Next generation frontend tooling

---

<div align="center">

**Made with ❤️ using Clean Architecture**

⭐ Star this repo if you find it helpful!

</div>


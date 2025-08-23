Tunga Test App

A modern web application built with Next.js 15, React 19, and Tailwind CSS 4, featuring a turbocharged development experience with Turbopack.

🚀 Core Framework

Next.js 15 with Turbopack for lightning-fast development builds

React 19 with the latest features including concurrent rendering

TypeScript for full type safety throughout the application

Tailwind CSS 4 with animations for modern, responsive styling

🏗️ Architecture & Implementation
State Management

useState and useReducer for component-level state

Custom hooks for reusable stateful logic across components

Context API for global state accessible by multiple components

Performance Optimizations

Turbopack for significantly faster development builds and hot reloading

React 19 performance improvements with concurrent features

Efficient re-rendering with proper dependency arrays in useEffect and useCallback

Dynamic imports for code splitting and lazy loading of components

Styling Approach

Tailwind CSS 4 with utility-first styling methodology

Responsive design using Tailwind's breakpoint system

Animation support through tailwindcss-animate plugin

Icon System

Iconify integration for a comprehensive icon library

Consistent iconography across the application

🛠️ Getting Started
Prerequisites

Node.js 18.17 or later

npm, yarn, or pnpm package manager

Installation

Clone the repository:

git clone <repository-url>
cd tunga


Install dependencies:

npm install
# or
yarn install
# or
pnpm install


Run the development server:

npm run dev
# or
yarn dev
# or
pnpm dev


Open http://localhost:3000
 in your browser.

Building for Production
npm run build
npm start

🔄 How to Fork and Extend

Fork the repository through your Git hosting service

Clone your forked repository locally

Install dependencies as shown above

Modify components in the app/ and components/ directories

Add new API routes in the app/api/ directory

Extend styles using Tailwind classes or add custom CSS

Add new hooks for reusable logic in the hooks/ directory

Key Customization Points

Modify app/layout.tsx to change the overall page structure

Update app/page.tsx to alter the home page

Add new pages in the app/ directory following Next.js 13+ conventions

Extend Tailwind theme in tailwind.config.js (if present)

Add new icons from Iconify library

📄 License

This project is built with open-source technologies. Check the original repository for specific licensing information.

# 🛍️ Shopping Cart Application

A modern, responsive e-commerce shopping cart application built with React and Vite. Browse products, add items to your cart, adjust quantities, and see real-time total calculations with a sleek dark theme interface.

## ✨ Features

- **Product Catalog**: Browse a curated selection of electronics and gadgets
- **Shopping Cart**: Add, remove, and manage items in your cart
- **Quantity Management**: Easily update product quantities with increment/decrement controls
- **Real-time Total**: Automatic calculation of cart totals as you shop
- **Dark Theme**: Modern dark UI with Tailwind CSS styling
- **Theme Toggle**: Switch between different color themes (if applicable)
- **Responsive Design**: Optimized for various screen sizes
- **Fast Development**: Vite's Hot Module Replacement (HMR) for instant feedback

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4
- **Linting**: ESLint 9
- **Runtime**: ES Modules

## 📋 Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

## 🚀 Getting Started

### Installation

1. Clone or navigate to the project directory:

```bash
cd "AWARDS 1 Web"
```

2. Install dependencies:

```bash
npm install
```

### Development

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── App.jsx                 # Main application component
├── App.css                 # Application styles
├── main.jsx               # Application entry point
├── index.css              # Global styles
├── components/
│   ├── ProductCard.jsx    # Individual product display
│   ├── Cart.jsx           # Cart container component
│   ├── CartItems.jsx      # Cart items list display
│   └── ThemeToggler.jsx   # Theme switching component
├── data/
│   └── product.js         # Product catalog data
└── hooks/
    └── useCart.js         # Custom hook for cart management
```

## 🧩 Key Components

### ProductCard

Displays individual products with images, names, prices, and an "Add to Cart" button.

### Cart

Main cart component that displays:

- List of items in the cart
- Item quantities
- Price per item
- Total cart value
- Remove and update quantity controls

### CartItems

Sub-component of Cart that renders individual cart items with controls.

### ThemeToggler

Component for switching between different UI themes.

### useCart (Custom Hook)

Manages cart state including:

- Adding items to cart
- Removing items from cart
- Updating item quantities
- Calculating total price

## 💻 Usage Example

The application displays a product catalog on the left side and a shopping cart on the right. Users can:

1. Click "Add to Cart" on any product
2. View items appear in the cart panel
3. Adjust quantities using controls
4. Remove items as needed
5. See total price update automatically

## 📦 Dependencies

### Production

- `react` - JavaScript library for building user interfaces
- `react-dom` - React package for working with DOM
- `tailwindcss` - Utility-first CSS framework
- `@tailwindcss/vite` - Vite plugin for Tailwind CSS

### Development

- `vite` - Next generation frontend tooling
- `@vitejs/plugin-react` - React plugin for Vite
- `eslint` - JavaScript linter for code quality
- `eslint-plugin-react-hooks` - ESLint rules for React hooks
- `eslint-plugin-react-refresh` - ESLint rules for React Refresh

## 🎨 Styling

The application uses Tailwind CSS for styling, providing:

- Utility-first CSS approach
- Dark theme with zinc color scheme
- Responsive layout using flexbox
- Custom component styling

## 📝 License

This project is private and proprietary.

## 🤝 Contributing

To contribute to this project, please ensure:

- Code follows ESLint rules
- Changes are tested locally
- Components are reusable and well-documented

---

**Built with ❤️ using React and Vite**

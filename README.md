# Neura Dashboard

A modern, responsive e-commerce product dashboard built with React, TypeScript, and Redux Toolkit. Browse products from the Fake Store API with advanced filtering, sorting, and favorites functionality.

## 🌐 Live Demo

Check out the live application: [https://neura-dashboard.vercel.app/](https://neura-dashboard.vercel.app/)

## 🚀 Features

- **Product Catalog**: Browse a comprehensive list of products with detailed information
- **Advanced Filtering**: Filter products by category and search by name
- **Sorting Options**: Sort products by price (low to high, high to low)
- **Product Details**: View detailed product information including ratings and descriptions
- **Favorites System**: Add/remove products to/from favorites with persistent storage
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with smooth animations and hover effects
- **TypeScript**: Full type safety throughout the application
- **Testing**: Comprehensive unit and integration tests

## 🛠️ Tech Stack

- **Frontend**: React 19 with TypeScript
- **State Management**: Redux Toolkit with RTK Query
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **Testing**: Vitest with React Testing Library
- **API**: Fake Store API (https://fakestoreapi.com)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd neura-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npx vitest
```

Run tests with coverage:
```bash
npx vitest run --coverage
```

## 🏗️ Build for Production

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Preview the production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
src/
├── app/
│   ├── hooks.ts          # Redux hooks
│   ├── store.ts          # Redux store configuration
├── components/
│   ├── NavBar.tsx        # Navigation component
│   ├── Loader.tsx        # Loading spinner
│   ├── ErrorState.tsx    # Error display
│   └── EmptyState.tsx    # Empty state display
├── features/
│   ├── products/
│   │   ├── ProductCard.tsx     # Product card component
│   │   ├── ProductDetail.tsx   # Product detail page
│   │   ├── ProductsGrid.tsx    # Products listing
│   │   ├── productsSlice.ts    # Products Redux slice
│   │   ├── productsSelectors.ts # Products selectors
│   │   └── productsThunks.ts   # Products async actions
│   ├── filters/
│   │   ├── FilterBar.tsx       # Search and filter controls
│   │   ├── filtersSlice.ts     # Filters Redux slice
│   │   └── filtersSelectors.ts # Filters selectors
│   └── favorites/
│       ├── FavoritesPage.tsx   # Favorites page
│       ├── favoritesSlice.ts   # Favorites Redux slice
│       ├── favoritesSelectors.ts # Favorites selectors
│       └── favorites.test.ts   # Favorites tests
├── hooks/
│   ├── useDebounce.ts     # Debounce hook
│   └── useFavoriteToggle.ts # Favorite toggle hook
├── pages/
│   ├── ProductsPage.tsx   # Main products page
│   ├── ProductDetailPage.tsx # Product detail page
│   └── FavoritesPage.tsx  # Favorites page
├── routes/
│   └── AppRoutes.tsx      # Application routes
├── services/
│   └── productApi.ts      # API service functions
├── tests/
│   └── integration/
│       └── product-flow.test.tsx # Integration tests
├── types/
│   └── product.ts         # TypeScript type definitions
└── App.tsx                # Main App component
```

## 🎯 Key Components

### ProductCard
Displays individual product information with:
- Product image
- Title and category
- Rating with stars
- Price
- Favorite toggle button

### FilterBar
Provides search and filtering capabilities:
- Real-time search with debouncing
- Category filtering
- Price sorting

### Favorites System
Persistent favorites functionality:
- Add/remove products from favorites
- Dedicated favorites page
- Heart icon toggle with visual feedback

### Responsive Navigation
Sticky navigation bar with:
- Brand logo
- Active link highlighting
- Mobile-friendly design

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run test suite

### Code Quality

The project includes:
- ESLint configuration for code quality
- TypeScript for type safety
- Comprehensive test coverage
- Responsive design principles

## 🌐 API

The application uses the [Fake Store API](https://fakestoreapi.com) which provides:
- Product catalog with detailed information
- Category filtering
- Realistic e-commerce data

## 📱 Responsive Design

The dashboard is fully responsive and works seamlessly across:
- Desktop computers
- Tablets
- Mobile phones

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ using React, TypeScript, and modern web technologies.

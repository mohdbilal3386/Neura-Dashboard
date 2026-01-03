import { Routes, Route, Navigate } from 'react-router-dom'
import ProductsPage from '../pages/ProductsPage'
import ProductDetailPage from '../pages/ProductDetailPage'
import FavoritesPage from '../pages/FavoritesPage'


const AppRoutes = () => {
    return (
        <Routes>
            {/* Default route */}
            <Route path="/" element={<ProductsPage />} />

            {/* Product detail */}
            <Route path="/product/:id" element={<ProductDetailPage />} />

            {/* Favorites */}
            <Route path="/favorites" element={<FavoritesPage />} />

            {/* Catch-all redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default AppRoutes


import { useAppSelector } from '../../app/hooks'
import ErrorState from '../../components/ErrorState'
import { ProductCard } from '../products/ProductCard'
import {
    selectFavorites,
} from './favoritesSelectors'
import { useNavigate } from 'react-router-dom'

export const FavoritesPage = () => {
    const favorites = useAppSelector(selectFavorites)
    const navigate = useNavigate()

    if (favorites.length === 0) {
        return (
            <ErrorState message="No favorite products added yet." />
        )
    }

    return (
        <div className="max-w-7xl mx-auto p-4">
            <h1 className="text-2xl font-bold mb-6">My Favorites</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {favorites.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onClick={() => navigate(`/product/${product.id}`)}
                    />
                ))}
            </div>
        </div>
    )
}

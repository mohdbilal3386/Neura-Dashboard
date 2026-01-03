import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import type { Product } from '../../types/product'
import { useFavoriteToggle } from '../../hooks/useFavoriteToggle'

interface Props {
    product: Product
    onClick: () => void
    isFavorite?: boolean
    onFavoriteToggle?: () => void
}

export const ProductCard = ({
    product,
    onClick,
    isFavorite: propIsFavorite,
    onFavoriteToggle: propOnFavoriteToggle,
}: Props) => {
    const { isFavorite: hookIsFavorite, toggleFavorite: hookToggle } = useFavoriteToggle(product)
    const isFavorite = propIsFavorite ?? hookIsFavorite
    const onFavoriteToggle = propOnFavoriteToggle ?? hookToggle

    return (
        <div className="relative bg-white rounded-xl p-4 shadow-sm hover:shadow-lg cursor-pointer transition-all duration-200 border border-gray-100" onClick={onClick}>
            {/* Favorite button */}
            <button
                onClick={(e) => {
                    e.stopPropagation()
                    onFavoriteToggle()
                }}
                className="absolute top-2 right-2 text-red-500 text-xl z-10"
            >
                {isFavorite ? <FaHeart /> : <FaRegHeart />}
            </button>

            <img
                src={product.image}
                className="h-40 mx-auto object-contain mb-3"
                alt={product.title}
            />
            <h3 className="font-semibold text-sm line-clamp-2 mb-1">{product.title}</h3>
            <p className="text-xs text-gray-500 capitalize mb-2">{product.category}</p>
            {product.rating && (
                <div className="flex items-center space-x-1 mb-2">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <FaStar
                                key={i}
                                className={`text-xs ${i < Math.floor(product.rating!.rate) ? 'text-yellow-400' : 'text-gray-300'}`}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-gray-500">({product.rating.count})</span>
                </div>
            )}
            <p className="text-lg font-bold text-green-600">${product.price}</p>
        </div>
    )
}

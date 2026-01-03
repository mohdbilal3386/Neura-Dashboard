import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProductById } from './productsThunks'
import { selectSelectedProduct } from './productsSelectors'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import Loader from '../../components/Loader'
import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import { useFavoriteToggle } from '../../hooks/useFavoriteToggle'

export const ProductDetail = () => {
    const { id } = useParams()
    const dispatch = useAppDispatch()
    const product = useAppSelector(selectSelectedProduct)
    const { isFavorite, toggleFavorite } = useFavoriteToggle(product)

    useEffect(() => {
        if (id) dispatch(fetchProductById(Number(id)))
    }, [id, dispatch])

    if (!product) return <Loader />

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="grid md:grid-cols-2 gap-8">
                <div className="relative">
                    <button
                        onClick={toggleFavorite}
                        className="absolute top-4 right-4 text-red-500 text-2xl z-10"
                    >
                        {isFavorite ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    <img src={product.image} className="w-full h-96 object-contain rounded-lg shadow-lg" alt={product.title} />
                </div>
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
                    <p className="text-lg text-gray-600 capitalize">{product.category}</p>
                    {product.rating && (
                        <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar
                                        key={i}
                                        className={`text-lg ${i < Math.floor(product.rating!.rate) ? 'text-yellow-400' : 'text-gray-300'}`}
                                    />
                                ))}
                            </div>
                            <span className="text-gray-600">({product.rating.count} reviews)</span>
                        </div>
                    )}
                    <p className="text-3xl font-semibold text-green-600">${product.price}</p>
                    <p className="text-gray-700 leading-relaxed">{product.description}</p>
                </div>
            </div>
        </div>
    )
}

import { useAppDispatch, useAppSelector } from '../app/hooks'
import { addToFavorites, removeFromFavorites } from '../features/favorites/favoritesSlice'
import { selectIsFavorite } from '../features/favorites/favoritesSelectors'
import type { Product } from '../types/product'

export const useFavoriteToggle = (product: Product | null) => {
    const dispatch = useAppDispatch()
    const isFavoriteSelector = useAppSelector(selectIsFavorite)
    const isFavorite = product ? isFavoriteSelector(product.id) : false

    const toggleFavorite = () => {
        if (!product) return
        if (isFavorite) {
            dispatch(removeFromFavorites(product))
        } else {
            dispatch(addToFavorites(product))
        }
    }

    return { isFavorite, toggleFavorite }
}
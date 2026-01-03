import { useEffect } from 'react'
import { fetchProducts } from './productsThunks'
import { selectProductsStatus } from './productsSelectors'
import { selectFilteredProducts } from '../filters/filtersSelectors'
import { ProductCard } from './ProductCard'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import type { Product } from '../../types/product'
import Loader from '../../components/Loader'
import ErrorState from '../../components/ErrorState'
import EmptyState from '../../components/EmptyState'

export const ProductsGrid = () => {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const products = useAppSelector(selectFilteredProducts)
    const status = useAppSelector(selectProductsStatus)
    const error = useAppSelector((state) => state.products.error)

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    if (status === 'loading') return <Loader />
    if (error) return <ErrorState message={error} />
    if (products.length === 0) return <EmptyState message="No products found" />

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((p: Product) => (
                <ProductCard
                    key={p.id}
                    product={p}
                    onClick={() => navigate(`/product/${p.id}`)}
                />
            ))}
        </div>
    )
}

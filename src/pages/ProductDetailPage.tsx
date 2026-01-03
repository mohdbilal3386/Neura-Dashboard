import { Link } from 'react-router-dom'
import { ProductDetail } from '../features/products/ProductDetail'

const ProductDetailPage = () => {
    return (
        <section className="p-4 max-w-5xl mx-auto">
            <Link
                to="/"
                className="text-sm text-blue-600 mb-4 inline-block"
            >
                ← Back to products
            </Link>

            <ProductDetail />
        </section>
    )
}

export default ProductDetailPage

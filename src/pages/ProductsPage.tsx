import { FilterBar } from "../features/filters/FilterBar"
import { ProductsGrid } from "../features/products/ProductsGrid"

const ProductsPage = () => {
    return (
        <section className="p-4 max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">
                Products
            </h1>

            <FilterBar />

            <ProductsGrid />
        </section>
    )
}

export default ProductsPage

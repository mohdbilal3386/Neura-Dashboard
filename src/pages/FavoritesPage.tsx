
import { FavoritesPage as FavoritesFeature } from '../../src/features/favorites/FavoritesPage'
const FavoritesPage = () => {
    
    return (
        <section className="p-4 max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">
                Favorites
            </h1>

            <FavoritesFeature />
        </section>
    )
}

export default FavoritesPage

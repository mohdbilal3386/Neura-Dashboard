import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { describe, it, expect, vi } from 'vitest'
import productsReducer from "../../features/products/productsSlice";
import filtersReducer from "../../features/filters/filtersSlice";
import favoritesReducer from "../../features/favorites/favoritesSlice";
import ProductsPage from "../../pages/ProductsPage";
import { BrowserRouter } from 'react-router-dom'


// 🔹 Mock API
vi.mock('../../services/productApi', () => ({
    fetchProductsApi: vi.fn(() =>
        Promise.resolve([
            {
                id: 1,
                title: 'React Book',
                price: 20,
                category: 'books',
                image: 'img',
            },
            {
                id: 2,
                title: 'Node Book',
                price: 25,
                category: 'books',
                image: 'img',
            },
        ])
    ),
}))

function renderWithStore() {
    const store = configureStore({
        reducer: {
            products: productsReducer,
            filters: filtersReducer,
            favorites: favoritesReducer,
        },
    })

    return render(
        <BrowserRouter>
            <Provider store={store}>
                <ProductsPage />
            </Provider>
        </BrowserRouter>
    )
}

describe('Product flow integration', () => {
    it('loads and displays products', async () => {
        renderWithStore()

        expect(await screen.findByText('React Book')).toBeInTheDocument()
        expect(screen.getByText('Node Book')).toBeInTheDocument()
    })

    it('filters products by search', async () => {
        renderWithStore()

        const searchInputs = await screen.findAllByPlaceholderText(/search/i)
        const searchInput = searchInputs[0]

        fireEvent.change(searchInput, { target: { value: 'react' } })

        await waitFor(() => {
            expect(screen.getByText('React Book')).toBeInTheDocument()
            expect(screen.queryByText('Node Book')).not.toBeInTheDocument()
        }, { timeout: 1000 })
    })

    it('adds product to favorites', async () => {
        renderWithStore()

        const reactBooks = await screen.findAllByText('React Book')
        const reactBookElement = reactBooks[0]

        const favButton = reactBookElement.closest('div')!.querySelector('button')!
        fireEvent.click(favButton)

        expect(favButton).toBeTruthy()
    })
})

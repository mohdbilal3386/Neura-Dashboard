import { describe, it, expect } from 'vitest'
import reducer, {
  addToFavorites,
  removeFromFavorites,
  clearFavorites,
} from './favoritesSlice'
import type { Product } from '../../types/product'

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  price: 99,
  description: 'Test',
  category: 'electronics',
  image: 'test.png',
}

describe('favoritesSlice', () => {
  it('should return initial state', () => {
    const state = reducer(undefined, { type: 'unknown' })

    expect(state).toEqual({ items: [] })
  })

  it('should add product to favorites', () => {
    const state = reducer(
      undefined,
      addToFavorites(mockProduct)
    )

    expect(state.items.length).toBe(1)
    expect(state.items[0].id).toBe(1)
  })

  it('should not add duplicate favorites', () => {
    const state = reducer(
      { items: [mockProduct] },
      addToFavorites(mockProduct)
    )

    expect(state.items.length).toBe(1)
  })

  it('should remove product from favorites', () => {
    const state = reducer(
      { items: [mockProduct] },
      removeFromFavorites(mockProduct)
    )

    expect(state.items.length).toBe(0)
  })

  it('should clear favorites', () => {
    const state = reducer(
      { items: [mockProduct] },
      clearFavorites()
    )

    expect(state.items).toEqual([])
  })
})

import { useEffect, useState } from 'react'
import {
    setSearch,
    setCategory,
    setSort,
} from './filtersSlice'
import { selectFilters } from './filtersSelectors'
import { useDebounce } from '../../hooks/useDebounce'
import { useAppDispatch, useAppSelector } from '../../app/hooks'


export const FilterBar = () => {
    const dispatch = useAppDispatch()
    const filters = useAppSelector(selectFilters)

    const [searchInput, setSearchInput] = useState(filters.search)
    const debouncedSearch = useDebounce(searchInput, 300)

    useEffect(() => {
        dispatch(setSearch(debouncedSearch))
    }, [debouncedSearch, dispatch])

    return (
        <div className="flex flex-wrap gap-4 mb-6">
            {/* Search */}
            <input
                type="text"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="border rounded-lg px-3 py-2 w-full sm:w-64"
            />

            {/* Category */}
            <select
                value={filters.category}
                onChange={(e) => dispatch(setCategory(e.target.value))}
                className="border rounded-lg px-3 py-2"
            >
                <option value="">All Categories</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewelery</option>
                <option value="men's clothing">Men</option>
                <option value="women's clothing">Women</option>
            </select>

            {/* Sort */}
            <select
                value={filters.sort}
                onChange={(e) =>
                    dispatch(setSort(e.target.value as 'asc' | 'desc'))
                }
                className="border rounded-lg px-3 py-2"
            >
                <option value="asc">Price: Low → High</option>
                <option value="desc">Price: High → Low</option>
            </select>
        </div>
    )
}

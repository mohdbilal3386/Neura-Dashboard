import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface FiltersState {
  search: string;
  category: string;
  sort: "asc" | "desc";
}

const initialState: FiltersState = {
  search: "",
  category: "",
  sort: "asc",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.category = action.payload;
    },
    setSort(state, action: PayloadAction<"asc" | "desc">) {
      state.sort = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setSearch, setCategory, setSort, resetFilters } =
  filtersSlice.actions;

export default filtersSlice.reducer;

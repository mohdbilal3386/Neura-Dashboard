import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchProductsApi,
  fetchProductByIdApi,
} from "../../services/productApi";
import type { Product } from "../../types/product";

export const fetchProducts = createAsyncThunk<Product[]>(
  "products/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchProductsApi();
    } catch (error) {
      console.error("Error fetching products:", error);
      return rejectWithValue("Failed to fetch products");
    }
  }
);

export const fetchProductById = createAsyncThunk<Product, number>(
  "products/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      return await fetchProductByIdApi(id);
    } catch (error) {
      console.error("Error fetching product by ID:", error);
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to fetch product"
      );
    }
  }
);

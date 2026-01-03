import { describe, it, expect } from "vitest";
import reducer, { clearSelectedProduct, type ProductsState } from "./productsSlice";
import { fetchProducts, fetchProductById } from "./productsThunks";
import type { Product } from "../../types/product";

const mockProducts: Product[] = [
  {
    id: 1,
    title: "Test Product",
    price: 100,
    description: "Test desc",
    category: "electronics",
    image: "test.png",
  },
];

describe("productsSlice", () => {
  it("should return initial state", () => {
    const state = reducer(undefined, { type: "unknown" });

    expect(state).toEqual({
      items: [],
      selectedProduct: null,
      status: "idle",
      error: null,
    });
  });

  it("should handle clearSelectedProduct", () => {
    const prevState = {
      items: [],
      selectedProduct: mockProducts[0],
      status: "idle",
      error: null,
    } as ProductsState;

    const state = reducer(prevState, clearSelectedProduct());

    expect(state.selectedProduct).toBeNull();
  });

  it("should handle fetchProducts.pending", () => {
    const action = { type: fetchProducts.pending.type };
    const state = reducer(undefined, action);

    expect(state.status).toBe("loading");
  });

  it("should handle fetchProducts.fulfilled", () => {
    const action = {
      type: fetchProducts.fulfilled.type,
      payload: mockProducts,
    };

    const state = reducer(undefined, action);

    expect(state.status).toBe("idle");
    expect(state.items).toEqual(mockProducts);
  });

  it("should handle fetchProducts.rejected", () => {
    const action = {
      type: fetchProducts.rejected.type,
      payload: "Failed to fetch products",
    };

    const state = reducer(undefined, action);

    expect(state.status).toBe("failed");
    expect(state.error).toBe("Failed to fetch products");
  });

  it("should handle fetchProductById.fulfilled", () => {
    const action = {
      type: fetchProductById.fulfilled.type,
      payload: mockProducts[0],
    };

    const state = reducer(undefined, action);

    expect(state.selectedProduct).toEqual(mockProducts[0]);
  });
});

import axios from "axios";
import type { Product } from "../types/product";

const API_URL = "https://fakestoreapi.com";

export const fetchProductsApi = async (): Promise<Product[]> => {
  const response = await axios.get(`${API_URL}/products`);
  return response.data;
};

export const fetchProductByIdApi = async (id: number): Promise<Product> => {
  const response = await axios.get(`${API_URL}/products/${id}`);
  return response.data;
};

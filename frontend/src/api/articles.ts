import axios from "axios";
import type { Article } from "../types";

const API_URL = import.meta.env.VITE_API_URL;

export async function getArticles(params?: {
  query?: string;
  category?: string;
  language?: string;
  start_date?: string;
  end_date?: string;
  skip?: number;
  limit?: number;
}): Promise<Article[]> {
  const response = await axios.get(`${API_URL}/articles`, { params });
  return response.data;
}

export async function getArticle(id: string): Promise<Article> {
  const response = await axios.get(`${API_URL}/articles/${id}`);
  return response.data;
}

export async function getCategories(): Promise<string[]> {
  const response = await axios.get(`${API_URL}/categories`);
  return response.data.categories;
}

export async function getLanguages(): Promise<string[]> {
  const response = await axios.get(`${API_URL}/languages`);
  return response.data.languages;
}

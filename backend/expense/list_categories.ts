import { api } from "encore.dev/api";
import { expenseDB } from "./db";
import type { CategoryListResponse, Category } from "./types";

// Retrieves all expense categories.
export const listCategories = api<void, CategoryListResponse>(
  { expose: true, method: "GET", path: "/categories" },
  async () => {
    const categories = await expenseDB.queryAll<Category>`
      SELECT * FROM categories ORDER BY name
    `;
    
    return { categories };
  }
);

import { api } from "encore.dev/api";
import { expenseDB } from "./db";
import type { CreateCategoryRequest, Category } from "./types";

// Creates a new expense category.
export const createCategory = api<CreateCategoryRequest, Category>(
  { expose: true, method: "POST", path: "/categories" },
  async (req) => {
    const category = await expenseDB.queryRow<Category>`
      INSERT INTO categories (name, color)
      VALUES (${req.name}, ${req.color})
      RETURNING *
    `;
    
    return category!;
  }
);

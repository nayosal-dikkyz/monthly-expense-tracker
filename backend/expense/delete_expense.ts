import { api, APIError } from "encore.dev/api";
import { expenseDB } from "./db";

interface DeleteExpenseParams {
  id: number;
}

// Deletes an expense.
export const deleteExpense = api<DeleteExpenseParams, void>(
  { expose: true, method: "DELETE", path: "/expenses/:id" },
  async (req) => {
    const result = await expenseDB.queryRow`
      DELETE FROM expenses WHERE id = ${req.id} RETURNING id
    `;
    
    if (!result) {
      throw APIError.notFound("expense not found");
    }
  }
);

import { api, APIError } from "encore.dev/api";
import { expenseDB } from "./db";
import type { UpdateExpenseRequest, Expense } from "./types";

// Updates an existing expense.
export const updateExpense = api<UpdateExpenseRequest, Expense>(
  { expose: true, method: "PUT", path: "/expenses/:id" },
  async (req) => {
    const expense = await expenseDB.queryRow<Expense>`
      UPDATE expenses 
      SET title = ${req.title}, 
          amount = ${req.amount}, 
          category_id = ${req.category_id}, 
          description = ${req.description}, 
          expense_date = ${req.expense_date}
      WHERE id = ${req.id}
      RETURNING *
    `;
    
    if (!expense) {
      throw APIError.notFound("expense not found");
    }
    
    return expense;
  }
);

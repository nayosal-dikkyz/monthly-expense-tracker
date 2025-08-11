import { api, APIError } from "encore.dev/api";
import { expenseDB } from "./db";
import type { UpdateExpenseRequest, Expense } from "./types";

// Updates an existing expense.
export const updateExpense = api<UpdateExpenseRequest, Expense>(
  { expose: true, method: "PUT", path: "/expenses/:id" },
  async (req) => {
    const amountInCents = Math.round(req.amount * 100);
    
    const expense = await expenseDB.queryRow<Omit<Expense, 'amount'> & { amount: number }>`
      UPDATE expenses 
      SET title = ${req.title}, 
          amount = ${amountInCents}, 
          category_id = ${req.category_id}, 
          description = ${req.description}, 
          expense_date = ${req.expense_date}
      WHERE id = ${req.id}
      RETURNING *
    `;
    
    if (!expense) {
      throw APIError.notFound("expense not found");
    }
    
    return {
      ...expense,
      amount: expense.amount / 100
    };
  }
);

import { api, APIError } from "encore.dev/api";
import { expenseDB } from "./db";
import type { UpdateExpenseRequest, Expense } from "./types";

// Updates an existing expense.
export const updateExpense = api<UpdateExpenseRequest, Expense>(
  { expose: true, method: "PUT", path: "/expenses/:id" },
  async (req) => {
    const amountInCents = Math.round(req.amount * 100);
    
    const expense = await expenseDB.queryRow<Omit<Expense, 'amount'> & { amount: string }>`
      UPDATE expenses 
      SET title = ${req.title}, 
          amount = ${amountInCents}, 
          category_id = ${req.category_id}, 
          description = ${req.description}, 
          expense_date = ${req.expense_date}
      WHERE id = ${req.id}
      RETURNING id, title, amount::text as amount, category_id, description, expense_date, created_at
    `;
    
    if (!expense) {
      throw APIError.notFound("expense not found");
    }
    
    return {
      ...expense,
      amount: parseInt(expense.amount) / 100
    };
  }
);

import { api } from "encore.dev/api";
import { expenseDB } from "./db";
import type { CreateExpenseRequest, Expense } from "./types";

// Creates a new expense.
export const createExpense = api<CreateExpenseRequest, Expense>(
  { expose: true, method: "POST", path: "/expenses" },
  async (req) => {
    const amountInCents = Math.round(req.amount * 100);
    
    const expense = await expenseDB.queryRow<Omit<Expense, 'amount'> & { amount: string }>`
      INSERT INTO expenses (title, amount, category_id, description, expense_date)
      VALUES (${req.title}, ${amountInCents}, ${req.category_id}, ${req.description}, ${req.expense_date})
      RETURNING id, title, amount::text as amount, category_id, description, expense_date, created_at
    `;
    
    return {
      ...expense!,
      amount: parseInt(expense!.amount) / 100
    };
  }
);

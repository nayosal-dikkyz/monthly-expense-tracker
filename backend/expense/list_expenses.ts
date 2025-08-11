import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import { expenseDB } from "./db";
import type { ExpenseListResponse, ExpenseWithCategory } from "./types";

interface ListExpensesParams {
  year?: Query<number>;
  month?: Query<number>;
  category_id?: Query<number>;
}

// Retrieves expenses with optional filtering by year, month, and category.
export const listExpenses = api<ListExpensesParams, ExpenseListResponse>(
  { expose: true, method: "GET", path: "/expenses" },
  async (req) => {
    let query = `
      SELECT 
        e.id,
        e.title,
        e.amount::text as amount,
        e.category_id,
        e.description,
        e.expense_date,
        e.created_at,
        c.name as category_name,
        c.color as category_color
      FROM expenses e
      JOIN categories c ON e.category_id = c.id
    `;
    
    const conditions: string[] = [];
    const params: any[] = [];
    let paramIndex = 1;

    if (req.year !== undefined) {
      conditions.push(`EXTRACT(YEAR FROM e.expense_date) = $${paramIndex}`);
      params.push(req.year);
      paramIndex++;
    }

    if (req.month !== undefined) {
      conditions.push(`EXTRACT(MONTH FROM e.expense_date) = $${paramIndex}`);
      params.push(req.month);
      paramIndex++;
    }

    if (req.category_id !== undefined) {
      conditions.push(`e.category_id = $${paramIndex}`);
      params.push(req.category_id);
      paramIndex++;
    }

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }

    query += ` ORDER BY e.expense_date DESC, e.created_at DESC`;

    const rawExpenses = await expenseDB.rawQueryAll<Omit<ExpenseWithCategory, 'amount'> & { amount: string }>(query, ...params);
    
    const expenses = rawExpenses.map(expense => ({
      ...expense,
      amount: parseInt(expense.amount) / 100
    }));
    
    return { expenses };
  }
);

import { api } from "encore.dev/api";
import { expenseDB } from "./db";
import type { MonthlyExpenseParams, MonthlyStatsResponse } from "./types";

// Retrieves monthly expense statistics grouped by category.
export const getMonthlyStats = api<MonthlyExpenseParams, MonthlyStatsResponse>(
  { expose: true, method: "GET", path: "/expenses/stats/:year/:month" },
  async (req) => {
    const totalResult = await expenseDB.queryRow<{ total: number }>`
      SELECT COALESCE(SUM(amount), 0) as total
      FROM expenses
      WHERE EXTRACT(YEAR FROM expense_date) = ${req.year}
        AND EXTRACT(MONTH FROM expense_date) = ${req.month}
    `;

    const categoryStats = await expenseDB.queryAll<{
      category_name: string;
      category_color: string;
      total: number;
    }>`
      SELECT 
        c.name as category_name,
        c.color as category_color,
        COALESCE(SUM(e.amount), 0) as total
      FROM categories c
      LEFT JOIN expenses e ON c.id = e.category_id 
        AND EXTRACT(YEAR FROM e.expense_date) = ${req.year}
        AND EXTRACT(MONTH FROM e.expense_date) = ${req.month}
      GROUP BY c.id, c.name, c.color
      HAVING COALESCE(SUM(e.amount), 0) > 0
      ORDER BY total DESC
    `;

    return {
      total: (totalResult?.total || 0) / 100,
      by_category: categoryStats.map(stat => ({
        ...stat,
        total: stat.total / 100
      })),
    };
  }
);

export interface Category {
  id: number;
  name: string;
  color: string;
  created_at: Date;
}

export interface Expense {
  id: number;
  title: string;
  amount: number;
  category_id: number;
  description?: string;
  expense_date: Date;
  created_at: Date;
}

export interface ExpenseWithCategory extends Expense {
  category_name: string;
  category_color: string;
}

export interface CreateExpenseRequest {
  title: string;
  amount: number;
  category_id: number;
  description?: string;
  expense_date: Date;
}

export interface UpdateExpenseRequest {
  id: number;
  title: string;
  amount: number;
  category_id: number;
  description?: string;
  expense_date: Date;
}

export interface CreateCategoryRequest {
  name: string;
  color: string;
}

export interface MonthlyExpenseParams {
  year: number;
  month: number;
}

export interface ExpenseListResponse {
  expenses: ExpenseWithCategory[];
}

export interface CategoryListResponse {
  categories: Category[];
}

export interface MonthlyStatsResponse {
  total: number;
  by_category: Array<{
    category_name: string;
    category_color: string;
    total: number;
  }>;
}

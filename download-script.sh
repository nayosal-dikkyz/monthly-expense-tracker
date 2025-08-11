#!/bin/bash

# Script untuk membuat struktur folder dan file project
# Jalankan script ini di folder tempat Anda ingin membuat project

echo "Membuat struktur folder..."

# Buat folder utama
mkdir -p monthly-expense-tracker
cd monthly-expense-tracker

# Buat struktur folder backend
mkdir -p backend/expense/migrations

# Buat struktur folder frontend
mkdir -p frontend/components frontend/pages frontend/utils

echo "Struktur folder berhasil dibuat!"
echo ""
echo "Sekarang copy-paste setiap file dari dokumentasi ke lokasi berikut:"
echo ""
echo "Backend files:"
echo "- backend/expense/encore.service.ts"
echo "- backend/expense/db.ts"
echo "- backend/expense/types.ts"
echo "- backend/expense/create_expense.ts"
echo "- backend/expense/list_expenses.ts"
echo "- backend/expense/update_expense.ts"
echo "- backend/expense/delete_expense.ts"
echo "- backend/expense/create_category.ts"
echo "- backend/expense/list_categories.ts"
echo "- backend/expense/monthly_stats.ts"
echo "- backend/expense/migrations/1_create_tables.up.sql"
echo "- backend/expense/migrations/2_fix_amount_type.up.sql"
echo ""
echo "Frontend files:"
echo "- frontend/App.tsx"
echo "- frontend/components/Layout.tsx"
echo "- frontend/components/ExpenseForm.tsx"
echo "- frontend/components/CategoryForm.tsx"
echo "- frontend/components/MonthlyChart.tsx"
echo "- frontend/components/CategoryChart.tsx"
echo "- frontend/components/RecentExpenses.tsx"
echo "- frontend/pages/Dashboard.tsx"
echo "- frontend/pages/ExpenseList.tsx"
echo "- frontend/pages/Categories.tsx"
echo "- frontend/utils/format.ts"
echo ""
echo "Project siap digunakan setelah semua file di-copy!"

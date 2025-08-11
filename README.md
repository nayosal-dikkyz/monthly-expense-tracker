# Monthly Expense Tracker

Aplikasi pelacakan pengeluaran bulanan yang dibangun dengan Encore.ts backend dan React frontend.

## Fitur

- Melacak pengeluaran bulanan berdasarkan kategori
- Melihat statistik dan grafik pengeluaran
- Mengelola kategori pengeluaran
- Desain responsif dengan lokalisasi Indonesia

## Tech Stack

- **Backend**: Encore.ts dengan PostgreSQL
- **Frontend**: React, TypeScript, Tailwind CSS, shadcn/ui
- **Database**: PostgreSQL (dikelola oleh Encore.ts)

## Cara Download Project

### Opsi 1: Manual Download
1. Buat folder `monthly-expense-tracker` di komputer Anda
2. Buat struktur folder sesuai dengan file path yang ada
3. Copy-paste setiap file dari dokumentasi ke folder yang sesuai

### Opsi 2: Menggunakan Script Generator
Jalankan script berikut di terminal untuk membuat semua file:

```bash
# Buat folder utama
mkdir monthly-expense-tracker
cd monthly-expense-tracker

# Buat struktur folder backend
mkdir -p backend/expense/migrations

# Buat struktur folder frontend
mkdir -p frontend/components frontend/pages frontend/utils

# Kemudian copy-paste setiap file ke lokasi yang sesuai
```

### Opsi 3: Git Clone (jika sudah di GitHub)
```bash
git clone https://github.com/YOUR_USERNAME/monthly-expense-tracker.git
cd monthly-expense-tracker
```

## Struktur Project

```
monthly-expense-tracker/
├── backend/
│   └── expense/
│       ├── encore.service.ts
│       ├── db.ts
│       ├── types.ts
│       ├── create_expense.ts
│       ├── list_expenses.ts
│       ├── update_expense.ts
│       ├── delete_expense.ts
│       ├── create_category.ts
│       ├── list_categories.ts
│       ├── monthly_stats.ts
│       └── migrations/
│           ├── 1_create_tables.up.sql
│           └── 2_fix_amount_type.up.sql
└── frontend/
    ├── App.tsx
    ├── components/
    │   ├── Layout.tsx
    │   ├── ExpenseForm.tsx
    │   ├── CategoryForm.tsx
    │   ├── MonthlyChart.tsx
    │   ├── CategoryChart.tsx
    │   └── RecentExpenses.tsx
    ├── pages/
    │   ├── Dashboard.tsx
    │   ├── ExpenseList.tsx
    │   └── Categories.tsx
    └── utils/
        └── format.ts
```

## Cara Menjalankan

1. **Setup Encore.ts**: Ikuti dokumentasi Encore.ts untuk setup environment
2. **Install dependencies**: Dependencies akan otomatis terinstall oleh Leap/Encore
3. **Run development server**: Gunakan command yang disediakan oleh platform Anda

## Daftar File yang Perlu Di-copy

### Backend Files:
- `backend/expense/encore.service.ts`
- `backend/expense/db.ts`
- `backend/expense/types.ts`
- `backend/expense/create_expense.ts`
- `backend/expense/list_expenses.ts`
- `backend/expense/update_expense.ts`
- `backend/expense/delete_expense.ts`
- `backend/expense/create_category.ts`
- `backend/expense/list_categories.ts`
- `backend/expense/monthly_stats.ts`
- `backend/expense/migrations/1_create_tables.up.sql`
- `backend/expense/migrations/2_fix_amount_type.up.sql`

### Frontend Files:
- `frontend/App.tsx`
- `frontend/components/Layout.tsx`
- `frontend/components/ExpenseForm.tsx`
- `frontend/components/CategoryForm.tsx`
- `frontend/components/MonthlyChart.tsx`
- `frontend/components/CategoryChart.tsx`
- `frontend/components/RecentExpenses.tsx`
- `frontend/pages/Dashboard.tsx`
- `frontend/pages/ExpenseList.tsx`
- `frontend/pages/Categories.tsx`
- `frontend/utils/format.ts`

## Catatan

- Pastikan Anda memiliki environment Encore.ts yang sudah setup
- Database akan otomatis dibuat oleh Encore.ts berdasarkan migration files
- Semua dependencies sudah terdefinisi dan akan otomatis terinstall

## Kontribusi

Silakan buat pull request untuk perbaikan atau fitur baru.

## Lisensi

MIT License

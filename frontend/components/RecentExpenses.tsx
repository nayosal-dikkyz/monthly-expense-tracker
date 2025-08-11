import { useQuery } from "@tanstack/react-query";
import backend from "~backend/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, formatDate } from "../utils/format";

interface RecentExpensesProps {
  year: number;
  month: number;
}

export default function RecentExpenses({ year, month }: RecentExpensesProps) {
  const { data: expensesData } = useQuery({
    queryKey: ["recentExpenses", year, month],
    queryFn: () => backend.expense.listExpenses({ year, month }),
  });

  const recentExpenses = expensesData?.expenses.slice(0, 5) || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pengeluaran Terbaru</CardTitle>
      </CardHeader>
      <CardContent>
        {recentExpenses.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            Tidak ada pengeluaran terbaru
          </div>
        ) : (
          <div className="space-y-4">
            {recentExpenses.map((expense) => (
              <div key={expense.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: expense.category_color }}
                  />
                  <div>
                    <p className="font-medium">{expense.title}</p>
                    <p className="text-sm text-gray-500">
                      {expense.category_name} • {formatDate(expense.expense_date)}
                    </p>
                  </div>
                </div>
                <span className="font-semibold">{formatCurrency(expense.amount)}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

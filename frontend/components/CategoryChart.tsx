import { useQuery } from "@tanstack/react-query";
import backend from "~backend/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "../utils/format";

interface CategoryChartProps {
  year: number;
  month: number;
}

export default function CategoryChart({ year, month }: CategoryChartProps) {
  const { data: statsData } = useQuery({
    queryKey: ["categoryStats", year, month],
    queryFn: () => backend.expense.getMonthlyStats({ year, month }),
  });

  const total = statsData?.total || 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pengeluaran per Kategori</CardTitle>
      </CardHeader>
      <CardContent>
        {statsData?.by_category.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            Tidak ada data pengeluaran
          </div>
        ) : (
          <div className="space-y-4">
            {statsData?.by_category.map((category, index) => {
              const percentage = total > 0 ? (category.total / total) * 100 : 0;
              return (
                <div key={index} className="flex items-center space-x-4">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.category_color }}
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">{category.category_name}</span>
                      <span className="text-sm text-gray-600">
                        {percentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor: category.category_color,
                          width: `${percentage}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="w-20 text-sm text-right font-medium">
                    {formatCurrency(category.total)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

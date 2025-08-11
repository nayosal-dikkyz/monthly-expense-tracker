import { useQuery } from "@tanstack/react-query";
import backend from "~backend/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "../utils/format";

interface MonthlyChartProps {
  year: number;
}

export default function MonthlyChart({ year }: MonthlyChartProps) {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
    "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
  ];

  const { data: monthlyData } = useQuery({
    queryKey: ["monthlyChart", year],
    queryFn: async () => {
      const promises = months.map((_, index) =>
        backend.expense.getMonthlyStats({ year, month: index + 1 })
      );
      const results = await Promise.all(promises);
      return results.map((result, index) => ({
        month: months[index],
        total: result.total,
      }));
    },
  });

  const maxAmount = Math.max(...(monthlyData?.map(d => d.total) || [0]));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pengeluaran Bulanan {year}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {monthlyData?.map((data, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-8 text-sm text-gray-600">{data.month}</div>
              <div className="flex-1">
                <div className="bg-gray-200 rounded-full h-6 relative">
                  <div
                    className="bg-blue-500 h-6 rounded-full transition-all duration-300"
                    style={{
                      width: maxAmount > 0 ? `${(data.total / maxAmount) * 100}%` : "0%",
                    }}
                  />
                </div>
              </div>
              <div className="w-24 text-sm text-right font-medium">
                {formatCurrency(data.total)}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

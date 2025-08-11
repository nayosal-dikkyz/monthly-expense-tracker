import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import backend from "~backend/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import type { ExpenseWithCategory } from "~backend/expense/types";

interface ExpenseFormProps {
  isOpen: boolean;
  onClose: () => void;
  expense?: ExpenseWithCategory | null;
}

export default function ExpenseForm({ isOpen, onClose, expense }: ExpenseFormProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [expenseDate, setExpenseDate] = useState("");

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => backend.expense.listCategories(),
  });

  const createExpenseMutation = useMutation({
    mutationFn: backend.expense.createExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["monthlyStats"] });
      toast({
        title: "Berhasil",
        description: "Pengeluaran berhasil ditambahkan",
      });
      handleClose();
    },
    onError: (error) => {
      console.error("Create expense error:", error);
      toast({
        title: "Error",
        description: "Gagal menambahkan pengeluaran",
        variant: "destructive",
      });
    },
  });

  const updateExpenseMutation = useMutation({
    mutationFn: backend.expense.updateExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["monthlyStats"] });
      toast({
        title: "Berhasil",
        description: "Pengeluaran berhasil diperbarui",
      });
      handleClose();
    },
    onError: (error) => {
      console.error("Update expense error:", error);
      toast({
        title: "Error",
        description: "Gagal memperbarui pengeluaran",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (expense) {
      setTitle(expense.title);
      setAmount(expense.amount.toString());
      setCategoryId(expense.category_id.toString());
      setDescription(expense.description || "");
      setExpenseDate(new Date(expense.expense_date).toISOString().split('T')[0]);
    } else {
      setTitle("");
      setAmount("");
      setCategoryId("");
      setDescription("");
      setExpenseDate(new Date().toISOString().split('T')[0]);
    }
  }, [expense, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !amount || !categoryId || !expenseDate) {
      toast({
        title: "Error",
        description: "Mohon lengkapi semua field yang wajib diisi",
        variant: "destructive",
      });
      return;
    }

    const expenseData = {
      title,
      amount: parseFloat(amount),
      category_id: parseInt(categoryId),
      description: description || undefined,
      expense_date: new Date(expenseDate),
    };

    if (expense) {
      updateExpenseMutation.mutate({
        id: expense.id,
        ...expenseData,
      });
    } else {
      createExpenseMutation.mutate(expenseData);
    }
  };

  const handleClose = () => {
    setTitle("");
    setAmount("");
    setCategoryId("");
    setDescription("");
    setExpenseDate("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {expense ? "Edit Pengeluaran" : "Tambah Pengeluaran"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Judul *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masukkan judul pengeluaran"
              required
            />
          </div>

          <div>
            <Label htmlFor="amount">Jumlah *</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              required
            />
          </div>

          <div>
            <Label htmlFor="category">Kategori *</Label>
            <Select value={categoryId} onValueChange={setCategoryId} required>
              <SelectTrigger>
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                {categoriesData?.categories.map((category) => (
                  <SelectItem key={category.id} value={category.id.toString()}>
                    <div className="flex items-center space-x-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      <span>{category.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="date">Tanggal *</Label>
            <Input
              id="date"
              type="date"
              value={expenseDate}
              onChange={(e) => setExpenseDate(e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Deskripsi</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Deskripsi opsional"
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={handleClose}>
              Batal
            </Button>
            <Button
              type="submit"
              disabled={createExpenseMutation.isPending || updateExpenseMutation.isPending}
            >
              {expense ? "Perbarui" : "Simpan"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

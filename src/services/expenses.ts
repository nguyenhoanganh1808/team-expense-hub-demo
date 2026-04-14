import { expenses } from "../data/mockData.ts";
import type { Expense } from "../lib/types.ts";

export function listExpenses(): Expense[] {
  return expenses.map((expense) => ({ ...expense }));
}

export function getExpenseById(expenseId: string): Expense | undefined {
  const expense = expenses.find((entry) => entry.id === expenseId);
  return expense ? { ...expense } : undefined;
}

export function updateExpense(expenseId: string, update: Partial<Expense>): Expense | undefined {
  const index = expenses.findIndex((entry) => entry.id === expenseId);

  if (index === -1) {
    return undefined;
  }

  expenses[index] = { ...expenses[index], ...update };
  return { ...expenses[index] };
}

export function listApprovedExpenses(): Expense[] {
  return listExpenses().filter((expense) => expense.status === "approved");
}

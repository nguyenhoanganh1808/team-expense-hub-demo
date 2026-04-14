import type { Expense } from "../lib/types.ts";

export function summarizeExpenseHealth(expenses: Expense[]): string {
  const pendingCount = expenses.filter((expense) => expense.status === "pending").length;
  const approvedCount = expenses.filter((expense) => expense.status === "approved").length;

  return `${approvedCount} approved, ${pendingCount} pending`;
}

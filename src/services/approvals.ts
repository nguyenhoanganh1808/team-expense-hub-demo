import { canApproveExpenses } from "../lib/auth.ts";
import type { ApprovalResult, User } from "../lib/types.ts";
import { getExpenseById, updateExpense } from "./expenses.ts";

export function approveExpense(expenseId: string, actor: User): ApprovalResult {
  if (!canApproveExpenses(actor)) {
    return {
      ok: false,
      message: "User is not allowed to approve expenses."
    };
  }

  const expense = getExpenseById(expenseId);

  if (!expense) {
    return {
      ok: false,
      message: "Expense not found."
    };
  }

  if (expense.status !== "pending") {
    return {
      ok: false,
      message: "Only pending expenses can be approved."
    };
  }

  const updatedExpense = updateExpense(expenseId, {
    status: "approved",
    approvedBy: actor.id
  });

  return {
    ok: true,
    message: "Expense approved.",
    expense: updatedExpense
  };
}

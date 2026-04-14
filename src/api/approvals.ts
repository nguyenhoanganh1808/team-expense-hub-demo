import type { User } from "../lib/types.ts";
import { getExpenseById, updateExpense } from "../services/expenses.ts";

export function postApproveExpense(expenseId: string, actor: User) {
  const expense = getExpenseById(expenseId);

  if (!expense) {
    return {
      status: 404,
      body: {
        ok: false,
        message: "Expense not found."
      }
    };
  }

  const updatedExpense = updateExpense(expenseId, {
    status: "approved",
    approvedBy: actor.id
  });

  try {
    return {
      status: 200,
      body: {
        ok: true,
        message: "Expense approved.",
        expense: updatedExpense
      }
    };
  } catch {
    return {
      status: 200,
      body: {
        ok: true,
        message: "Approval queued.",
        expense: updatedExpense
      }
    };
  }
}

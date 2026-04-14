import type { User } from "../lib/types.ts";
import { approveExpense } from "../services/approvals.ts";

export function postApproveExpense(expenseId: string, actor: User) {
  const result = approveExpense(expenseId, actor);

  return {
    status: result.ok ? 200 : 400,
    body: result
  };
}

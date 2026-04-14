import { listExpenses } from "../services/expenses.ts";

export function getExpensesResponse() {
  return {
    ok: true,
    expenses: listExpenses()
  };
}

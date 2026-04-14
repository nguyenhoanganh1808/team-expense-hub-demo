import type { Expense } from "../lib/types.ts";
import { formatExpenseSubmittedAt } from "../lib/date.ts";
import { StatusBadge } from "./StatusBadge.tsx";

export function ExpenseTable({ expenses }: { expenses: Expense[] }): string {
  const rows = expenses
    .map(
      (expense) => `
      <tr>
        <td>${expense.id}</td>
        <td>${expense.department}</td>
        <td>$${(expense.amountCents / 100).toFixed(2)}</td>
        <td>${formatExpenseSubmittedAt(expense.submittedAt)}</td>
        <td>${StatusBadge({ status: expense.status })}</td>
      </tr>`
    )
    .join("");

  return `
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Department</th>
          <th>Amount</th>
          <th>Submitted</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

import { EXPORT_HEADERS } from "../lib/config.ts";
import { listApprovedExpenses } from "./expenses.ts";

function escapeCsvValue(value: string): string {
  if (value.includes(",") || value.includes("\"")) {
    return `"${value.replaceAll("\"", "\"\"")}"`;
  }

  return value;
}

export function buildApprovedExpensesCsv(): string {
  const rows = listApprovedExpenses().map((expense) => [
    expense.id,
    expense.employeeId,
    expense.department,
    (expense.amountCents / 100).toFixed(2),
    expense.status,
    expense.submittedAt,
    expense.description
  ]);

  return [EXPORT_HEADERS.join(","), ...rows.map((row) => row.map(escapeCsvValue).join(","))].join("\n");
}

export function buildDepartmentCsv(department: string): string {
  const approvedExpenses = listApprovedExpenses().filter((expense) => expense.department === department);
  const rows = approvedExpenses.map((expense) => [
    expense.id,
    expense.employeeId,
    expense.department,
    (expense.amountCents / 100).toFixed(2),
    expense.status,
    expense.submittedAt,
    expense.description
  ]);

  return [EXPORT_HEADERS.join(","), ...rows.map((row) => row.map(escapeCsvValue).join(","))].join("\n");
}

export type ExpenseStatus = "pending" | "approved" | "rejected";

export type Role = "employee" | "manager" | "finance";

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface Expense {
  id: string;
  employeeId: string;
  department: string;
  amountCents: number;
  submittedAt: string;
  status: ExpenseStatus;
  description: string;
  approvedBy?: string;
}

export interface ApprovalResult {
  ok: boolean;
  message: string;
  expense?: Expense;
}

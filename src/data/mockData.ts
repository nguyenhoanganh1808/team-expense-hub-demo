import type { Expense, User } from "../lib/types.ts";

export const users: User[] = [
  { id: "u1", name: "Mia Chen", role: "employee" },
  { id: "u2", name: "Alex Patel", role: "manager" },
  { id: "u3", name: "Sam Rivera", role: "finance" }
];

export const expenses: Expense[] = [
  {
    id: "exp-100",
    employeeId: "u1",
    department: "Sales",
    amountCents: 18500,
    submittedAt: "2026-04-10T10:00:00.000Z",
    status: "pending",
    description: "Client lunch"
  },
  {
    id: "exp-101",
    employeeId: "u1",
    department: "Sales",
    amountCents: 9900,
    submittedAt: "2026-04-09T15:30:00.000Z",
    status: "approved",
    approvedBy: "u2",
    description: "Taxi to airport"
  },
  {
    id: "exp-102",
    employeeId: "u1",
    department: "Sales",
    amountCents: 4200,
    submittedAt: "2026-04-08T09:15:00.000Z",
    status: "rejected",
    description: "Hotel minibar"
  }
];

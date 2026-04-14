import type { User } from "./types.ts";

export function canApproveExpenses(user: User): boolean {
  return user.role === "manager" || user.role === "finance";
}

export function canExportExpenses(user: User): boolean {
  return user.role === "finance";
}

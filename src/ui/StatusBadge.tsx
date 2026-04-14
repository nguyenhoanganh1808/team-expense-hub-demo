import type { ExpenseStatus } from "../lib/types.ts";

export function StatusBadge({ status }: { status: ExpenseStatus }): string {
  const tone = {
    pending: "amber",
    approved: "green",
    rejected: "red"
  }[status];

  return `<span class="badge badge-${tone}">${status}</span>`;
}

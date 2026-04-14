import test from "node:test";
import assert from "node:assert/strict";

import { listExpenses } from "../src/services/expenses.ts";
import { summarizeExpenseHealth } from "../src/services/release.ts";

test("summarizeExpenseHealth returns basic counts", () => {
  const summary = summarizeExpenseHealth(listExpenses());

  assert.equal(summary, "1 approved, 1 pending");
});

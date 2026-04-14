import test from "node:test";
import assert from "node:assert/strict";

import { buildApprovedExpensesCsv } from "../src/services/exports.ts";
import { listApprovedExpenses } from "../src/services/expenses.ts";

test("listApprovedExpenses returns approved expenses only", () => {
  const approved = listApprovedExpenses();

  assert.equal(approved.length, 1);
  assert.equal(approved[0].status, "approved");
});

test("buildApprovedExpensesCsv includes a header row", () => {
  const csv = buildApprovedExpensesCsv();

  assert.match(csv, /^id,employeeId,department,amount,status,submittedAt,description/m);
  assert.match(csv, /exp-101/);
});

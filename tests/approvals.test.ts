import test from "node:test";
import assert from "node:assert/strict";

import { users } from "../src/data/mockData.ts";
import { postApproveExpense } from "../src/api/approvals.ts";

test("manager can approve a pending expense", () => {
  const manager = users.find((user) => user.role === "manager");

  assert.ok(manager);

  const response = postApproveExpense("exp-100", manager);

  assert.equal(response.status, 200);
  assert.equal(response.body.ok, true);
  assert.equal(response.body.expense?.approvedBy, manager.id);
});

test("missing expense returns not found", () => {
  const manager = users.find((user) => user.role === "manager");

  assert.ok(manager);

  const response = postApproveExpense("exp-999", manager);

  assert.equal(response.status, 404);
  assert.equal(response.body.ok, false);
});

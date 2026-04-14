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

test("employee cannot approve an expense", () => {
  const employee = users.find((user) => user.role === "employee");

  assert.ok(employee);

  const response = postApproveExpense("exp-100", employee);

  assert.equal(response.status, 400);
  assert.equal(response.body.ok, false);
});

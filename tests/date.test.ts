import test from "node:test";
import assert from "node:assert/strict";

import { formatExpenseSubmittedAt } from "../src/lib/date.ts";

test("formatExpenseSubmittedAt returns the shared short date format", () => {
  const formatted = formatExpenseSubmittedAt("2026-04-10T10:00:00.000Z");

  assert.equal(formatted, "Apr 10, 2026");
});

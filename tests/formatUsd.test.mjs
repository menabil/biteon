import assert from "node:assert/strict";
import test from "node:test";
import { formatUsd } from "../src/lib/formatUsd.js";

test("formats numeric and currency-string amounts as USD", () => {
  assert.equal(formatUsd(12.3), "$12.30");
  assert.equal(formatUsd("$12.3"), "$12.30");
});

test("preserves negative amounts and returns empty for missing values", () => {
  assert.equal(formatUsd("-$5.00"), "-$5.00");
  assert.equal(formatUsd(null), "");
  assert.equal(formatUsd(undefined), "");
});

test("preserves values that are not numeric", () => {
  assert.equal(formatUsd("FREE"), "FREE");
});

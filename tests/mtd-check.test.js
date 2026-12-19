"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateMtd, parseAmount, formatMoney } = require("../landing/mtd-check.js");

function base(overrides) {
  return Object.assign(
    {
      registered: true,
      property2425: 0,
      self2425: 0,
      property2526: 0,
      self2526: 0,
      property2627: 0,
      self2627: 0
    },
    overrides || {}
  );
}

test("parseAmount handles blanks, currency formatting and invalid input", () => {
  assert.equal(parseAmount(""), 0);
  assert.equal(parseAmount("   "), 0);
  assert.equal(parseAmount(null), 0);
  assert.equal(parseAmount(undefined), 0);
  assert.equal(parseAmount(0), 0);
  assert.equal(parseAmount("25000"), 25000);
  assert.equal(parseAmount("£25,000"), 25000);
  assert.equal(parseAmount(" £ 1,234.50 "), 1234.5);
  assert.ok(Number.isNaN(parseAmount("-100")));
  assert.ok(Number.isNaN(parseAmount("abc")));
  assert.ok(Number.isNaN(parseAmount("12.34.56")));
  assert.ok(Number.isNaN(parseAmount(-1)));
  assert.ok(Number.isNaN(parseAmount(Infinity)));
});

test("formatMoney formats whole pounds with commas", () => {
  assert.equal(formatMoney(0), "£0");
  assert.equal(formatMoney(850), "£850");
  assert.equal(formatMoney(50000), "£50,000");
  assert.equal(formatMoney(1234567), "£1,234,567");
});

test("not registered for Self Assessment returns the Not yet branch", () => {
  const result = calculateMtd(base({ registered: false, property2526: 80000 }));
  assert.equal(result.when, "Not yet");
  assert.equal(result.firstUpdate, null);
  assert.match(result.detail, /Self Assessment/);
});

test("income over £50,000 in 2024 to 2025 gives 6 April 2026", () => {
  const result = calculateMtd(base({ property2425: 50001 }));
  assert.equal(result.when, "6 April 2026");
  assert.equal(result.year, "2024 to 2025");
  assert.equal(result.firstUpdate, "7 August 2026 (for 6 April to 5 July 2026)");
  assert.equal(result.qualifyingIncome, 50001);
  assert.match(result.detail, /£50,001/);
});

test("thresholds are strict: exactly £50,000 in 2024 to 2025 does not trigger 2026", () => {
  const result = calculateMtd(base({ property2425: 50000 }));
  assert.equal(result.when, "Not on current thresholds");
});

test("property plus self-employment income is combined", () => {
  const result = calculateMtd(base({ property2425: 30000, self2425: 20001 }));
  assert.equal(result.when, "6 April 2026");
  assert.equal(result.qualifyingIncome, 50001);
});

test("over £30,000 in 2025 to 2026 gives 6 April 2027", () => {
  const result = calculateMtd(base({ property2526: 30001 }));
  assert.equal(result.when, "6 April 2027");
  assert.equal(result.year, "2025 to 2026");
  assert.equal(result.firstUpdate, "7 August 2027 (for 6 April to 5 July 2027)");
});

test("exactly £30,000 in 2025 to 2026 does not trigger 2027", () => {
  const result = calculateMtd(base({ property2526: 30000 }));
  assert.equal(result.when, "Not on current thresholds");
});

test("over £20,000 in 2026 to 2027 gives 6 April 2028", () => {
  const result = calculateMtd(base({ self2627: 20001 }));
  assert.equal(result.when, "6 April 2028");
  assert.equal(result.year, "2026 to 2027");
  assert.equal(result.firstUpdate, "7 August 2028 (for 6 April to 5 July 2028)");
});

test("exactly £20,000 in 2026 to 2027 does not trigger 2028", () => {
  const result = calculateMtd(base({ self2627: 20000 }));
  assert.equal(result.when, "Not on current thresholds");
});

test("earliest qualifying year wins", () => {
  const result = calculateMtd(
    base({ property2425: 60000, property2526: 60000, property2627: 60000 })
  );
  assert.equal(result.when, "6 April 2026");
});

test("2025/26 threshold triggers even when 2024/25 is under its limit", () => {
  const result = calculateMtd(
    base({ property2425: 50000, property2526: 35000, property2627: 100000 })
  );
  assert.equal(result.when, "6 April 2027");
});

test("blank and zero inputs give not on current thresholds", () => {
  const result = calculateMtd(base({ property2425: "", self2526: "  " }));
  assert.equal(result.when, "Not on current thresholds");
  assert.equal(result.firstUpdate, null);
  assert.match(result.detail, /£50,000/);
});

test("string inputs with currency formatting are accepted", () => {
  const result = calculateMtd(base({ property2526: "£30,001" }));
  assert.equal(result.when, "6 April 2027");
});

test("invalid input throws", () => {
  assert.throws(() => calculateMtd(base({ property2526: "lots" })), /non-negative/);
  assert.throws(() => calculateMtd(base({ property2526: -5 })), /non-negative/);
});

import assert from "node:assert/strict";
import test from "node:test";
import {
  filterExpenses,
  formatExpenseDate,
  getCategoryTotals,
  getExpenseSummary,
  getMonthlyTotals,
} from "../src/utils/expenseAnalytics.js";

const expenses = [
  { title: "Lunch", amount: 18, category: "Food", expenseDate: "2026-03-04T00:00:00.000Z" },
  { title: "Bus", amount: 3, category: "Travel", expenseDate: "2026-03-12T00:00:00.000Z" },
  { title: "Dinner", amount: 25, category: "Food", expenseDate: "2026-02-26T00:00:00.000Z" },
];

test("filters by category and inclusive date range", () => {
  assert.deepEqual(
    filterExpenses(expenses, { category: "Food", from: "2026-03-01", to: "2026-03-31" }).map((item) => item.title),
    ["Lunch"],
  );
});

test("summarizes total, count, and current UTC calendar month", () => {
  assert.deepEqual(getExpenseSummary(expenses, new Date("2026-03-20T12:00:00Z")), {
    total: 46,
    monthly: 21,
    count: 3,
  });
});

test("groups category and monthly totals", () => {
  assert.deepEqual(getCategoryTotals(expenses), [
    { category: "Food", amount: 43 },
    { category: "Travel", amount: 3 },
  ]);
  const monthly = getMonthlyTotals(expenses, new Date("2026-03-20T12:00:00Z"), 2);
  assert.equal(monthly[0].key, "2026-02");
  assert.equal(monthly[0].amount, 25);
  assert.equal(monthly[1].amount, 21);
});

test("formats date-only values without shifting the calendar day", () => {
  assert.match(formatExpenseDate("2026-03-04T00:00:00.000Z"), /Mar 4, 2026/);
});

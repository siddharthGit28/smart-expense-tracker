function expenseDay(expense) {
  return String(expense.expenseDate).slice(0, 10);
}

function filterExpenses(expenses, { category = "all", from = "", to = "" } = {}) {
  return expenses.filter((expense) => {
    const day = expenseDay(expense);
    return (
      (category === "all" || expense.category === category) &&
      (!from || day >= from) &&
      (!to || day <= to)
    );
  });
}

function getExpenseSummary(expenses, now = new Date()) {
  const month = now.getUTCMonth();
  const year = now.getUTCFullYear();
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const monthly = expenses.reduce((sum, expense) => {
    const day = expenseDay(expense);
    const date = new Date(`${day}T00:00:00.000Z`);
    return date.getUTCMonth() === month && date.getUTCFullYear() === year
      ? sum + Number(expense.amount)
      : sum;
  }, 0);

  return { total, monthly, count: expenses.length };
}

function getCategoryTotals(expenses) {
  const totals = new Map();
  for (const expense of expenses) {
    totals.set(
      expense.category,
      (totals.get(expense.category) || 0) + Number(expense.amount),
    );
  }
  return [...totals.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

function getMonthlyTotals(expenses, now = new Date(), monthCount = 6) {
  const months = [];
  for (let offset = monthCount - 1; offset >= 0; offset -= 1) {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    months.push({
      key: `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`,
      label: new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(date),
      amount: 0,
    });
  }

  const totals = new Map(months.map((month) => [month.key, month]));
  for (const expense of expenses) {
    const day = expenseDay(expense);
    const date = new Date(`${day}T00:00:00.000Z`);
    const key = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
    const month = totals.get(key);
    if (month) month.amount += Number(expense.amount);
  }
  return months;
}

function formatExpenseDate(value) {
  const [year, month, day] = expenseDay({ expenseDate: value }).split("-").map(Number);
  if (!year || !month || !day) return "Invalid date";
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export {
  filterExpenses,
  formatExpenseDate,
  getCategoryTotals,
  getExpenseSummary,
  getMonthlyTotals,
};

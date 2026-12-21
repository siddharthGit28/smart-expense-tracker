import { useCallback, useEffect, useMemo, useState } from "react";
import { expensesApi } from "./api/expenses.js";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import SpendingCharts from "./components/SpendingCharts.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import {
  filterExpenses,
  getCategoryTotals,
  getExpenseSummary,
  getMonthlyTotals,
} from "./utils/expenseAnalytics.js";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [actionError, setActionError] = useState("");
  const [filters, setFilters] = useState({ category: "all", from: "", to: "" });
  const [formExpense, setFormExpense] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [pendingId, setPendingId] = useState("");

  const loadExpenses = useCallback(async () => {
    setLoading(true);
    setPageError("");
    try {
      const data = await expensesApi.list();
      if (!Array.isArray(data)) throw new Error("The server returned an unexpected expense list.");
      setExpenses(data);
    } catch (error) {
      setPageError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const filteredExpenses = useMemo(() => filterExpenses(expenses, filters), [expenses, filters]);
  const summary = useMemo(() => getExpenseSummary(expenses), [expenses]);
  const categoryTotals = useMemo(() => getCategoryTotals(expenses), [expenses]);
  const monthlyTotals = useMemo(() => getMonthlyTotals(expenses), [expenses]);
  const categories = useMemo(
    () => [...new Set(expenses.map((expense) => expense.category))].sort((a, b) => a.localeCompare(b)),
    [expenses],
  );

  async function saveExpense(payload) {
    setSaving(true);
    setActionError("");
    try {
      if (formExpense) {
        await expensesApi.update(formExpense._id, payload);
      } else {
        await expensesApi.create(payload);
      }
      setFormOpen(false);
      setFormExpense(null);
      await loadExpenses();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteExpense(expense) {
    if (!window.confirm(`Delete "${expense.title}"? This cannot be undone.`)) return;
    setPendingId(expense._id);
    setActionError("");
    try {
      await expensesApi.remove(expense._id);
      await loadExpenses();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setPendingId("");
    }
  }

  function openCreateForm() {
    setFormExpense(null);
    setActionError("");
    setFormOpen(true);
  }

  function openEditForm(expense) {
    setFormExpense(expense);
    setActionError("");
    setFormOpen(true);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a aria-label="Spendwise home" className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">s.</span>
          <span>spendwise</span>
        </a>
        <div className="topbar-right">
          <span className="local-badge"><i /> Personal dashboard</span>
          <button className="button button-primary top-add-button" onClick={openCreateForm} type="button"><span>＋</span> Add expense</button>
        </div>
      </header>

      <div className="dashboard-content">
        <section className="page-intro">
          <div>
            <p className="eyebrow">Your money, made clear</p>
            <h1>Overview</h1>
            <p className="intro-copy">A little clarity goes a long way. Here's your spending at a glance.</p>
          </div>
          <div className="today-label"><span aria-hidden="true">◷</span>{new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date())}</div>
        </section>

        {actionError && <div className="alert" role="alert"><span>{actionError}</span><button aria-label="Dismiss error" onClick={() => setActionError("")} type="button">×</button></div>}

        {loading && expenses.length === 0 ? (
          <div aria-live="polite" className="loading-state"><span className="spinner" />Loading your expenses…</div>
        ) : (
          <>
            <SummaryCards summary={summary} />
            <SpendingCharts categoryTotals={categoryTotals} monthlyTotals={monthlyTotals} />
            <section aria-labelledby="transactions-title" className="panel transactions-panel">
              <div className="transactions-heading">
                <div><p className="eyebrow">The details</p><h2 id="transactions-title">Recent transactions</h2></div>
                <span className="transaction-count">{filteredExpenses.length} {filteredExpenses.length === 1 ? "expense" : "expenses"}</span>
              </div>
              <div className="filter-toolbar">
                <label className="filter-control category-filter">
                  <span>Category</span>
                  <select onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))} value={filters.category}>
                    <option value="all">All categories</option>
                    {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                  </select>
                </label>
                <label className="filter-control">
                  <span>From</span>
                  <input aria-label="Filter from date" onChange={(event) => setFilters((current) => ({ ...current, from: event.target.value }))} type="date" value={filters.from} />
                </label>
                <label className="filter-control">
                  <span>To</span>
                  <input aria-label="Filter to date" onChange={(event) => setFilters((current) => ({ ...current, to: event.target.value }))} type="date" value={filters.to} />
                </label>
                {(filters.category !== "all" || filters.from || filters.to) && <button className="clear-filters" onClick={() => setFilters({ category: "all", from: "", to: "" })} type="button">Clear filters</button>}
              </div>
              {pageError ? (
                <div className="error-state"><span className="error-symbol">!</span><h3>Couldn't load expenses</h3><p>{pageError}</p><button className="button button-quiet" onClick={loadExpenses} type="button">Try again</button></div>
              ) : (
                <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} onEdit={openEditForm} pendingId={pendingId} />
              )}
            </section>
          </>
        )}
      </div>

      <footer className="app-footer">A clearer view of where it goes <span>✦</span></footer>

      {formOpen && (
        <ExpenseForm
          expense={formExpense}
          onCancel={() => {
            if (!saving) {
              setFormOpen(false);
              setFormExpense(null);
            }
          }}
          onSubmit={saveExpense}
          saving={saving}
        />
      )}
    </main>
  );
}

export default App;

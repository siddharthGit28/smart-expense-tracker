import { formatExpenseDate } from "../utils/expenseAnalytics.js";
import { formatCurrency } from "./SummaryCards.jsx";

function ExpenseList({ expenses, onDelete, onEdit, pendingId }) {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <span aria-hidden="true" className="empty-icon">✳</span>
        <h3>No expenses found</h3>
        <p>Try changing your filters or add your first expense.</p>
      </div>
    );
  }

  return (
    <div className="expense-table-wrap">
      <table className="expense-table">
        <thead><tr><th>Expense</th><th>Category</th><th>Date</th><th className="amount-column">Amount</th><th><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense._id}>
              <td>
                <div className="expense-title">{expense.title}</div>
                {expense.description && <div className="expense-note">{expense.description}</div>}
              </td>
              <td><span className="category-pill">{expense.category}</span></td>
              <td className="date-cell">{formatExpenseDate(expense.expenseDate)}</td>
              <td className="amount-column expense-amount">{formatCurrency(expense.amount)}</td>
              <td>
                <div className="row-actions">
                  <button aria-label={`Edit ${expense.title}`} className="icon-button" disabled={pendingId === expense._id} onClick={() => onEdit(expense)} type="button">✎</button>
                  <button aria-label={`Delete ${expense.title}`} className="icon-button danger-icon" disabled={pendingId === expense._id} onClick={() => onDelete(expense)} type="button">{pendingId === expense._id ? "…" : "⌫"}</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;

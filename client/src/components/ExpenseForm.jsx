import { useEffect, useState } from "react";

const emptyExpense = {
  title: "",
  amount: "",
  category: "",
  expenseDate: new Date().toISOString().slice(0, 10),
  description: "",
};

function ExpenseForm({ expense, saving, onCancel, onSubmit }) {
  const [form, setForm] = useState(emptyExpense);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    setForm(
      expense
        ? {
            title: expense.title,
            amount: String(expense.amount),
            category: expense.category,
            expenseDate: String(expense.expenseDate).slice(0, 10),
            description: expense.description || "",
          }
        : { ...emptyExpense, expenseDate: new Date().toISOString().slice(0, 10) },
    );
    setValidationError("");
  }, [expense]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const amount = Number(form.amount);
    if (!form.title.trim() || !form.category.trim() || !form.expenseDate) {
      setValidationError("Add a title, category, and date to continue.");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setValidationError("Amount must be greater than zero.");
      return;
    }

    setValidationError("");
    onSubmit({
      title: form.title.trim(),
      amount,
      category: form.category.trim(),
      expenseDate: form.expenseDate,
      description: form.description.trim(),
    });
  }

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !saving) onCancel();
    }}>
      <section
        aria-labelledby="expense-form-title"
        aria-modal="true"
        className="expense-dialog"
        role="dialog"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">Expense details</p>
            <h2 id="expense-form-title">{expense ? "Edit expense" : "Add expense"}</h2>
          </div>
          <button aria-label="Close form" className="icon-button" disabled={saving} onClick={onCancel} type="button">
            ×
          </button>
        </div>
        <form className="expense-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input autoFocus maxLength="100" name="title" onChange={updateField} placeholder="e.g. Weekly groceries" required value={form.title} />
          </label>
          <div className="form-row">
            <label>
              Amount
              <span className="amount-input">
                <span>$</span>
                <input min="0.01" name="amount" onChange={updateField} placeholder="0.00" required step="0.01" type="number" value={form.amount} />
              </span>
            </label>
            <label>
              Date
              <input name="expenseDate" onChange={updateField} required type="date" value={form.expenseDate} />
            </label>
          </div>
          <label>
            Category
            <input maxLength="60" name="category" onChange={updateField} placeholder="e.g. Food & dining" required value={form.category} />
          </label>
          <label>
            Note <span className="optional-label">Optional</span>
            <textarea maxLength="500" name="description" onChange={updateField} placeholder="Add a little more detail" rows="3" value={form.description} />
          </label>
          {validationError && <p className="form-error" role="alert">{validationError}</p>}
          <div className="dialog-actions">
            <button className="button button-quiet" disabled={saving} onClick={onCancel} type="button">Cancel</button>
            <button className="button button-primary" disabled={saving} type="submit">
              {saving ? "Saving…" : expense ? "Save changes" : "Add expense"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ExpenseForm;

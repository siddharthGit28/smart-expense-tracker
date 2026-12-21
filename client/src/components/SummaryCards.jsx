function SummaryCards({ summary }) {
  const cards = [
    { label: "Total expenses", value: summary.total, detail: `${summary.count} transactions`, icon: "↗", tone: "violet" },
    { label: "This month", value: summary.monthly, detail: "Spent this calendar month", icon: "◷", tone: "mint" },
    { label: "Average expense", value: summary.count ? summary.total / summary.count : 0, detail: "Per transaction", icon: "⌁", tone: "peach" },
  ];

  return (
    <section aria-label="Spending overview" className="summary-grid">
      {cards.map((card) => (
        <article className="summary-card" key={card.label}>
          <div className={`summary-icon ${card.tone}`} aria-hidden="true">{card.icon}</div>
          <p className="summary-label">{card.label}</p>
          <p className="summary-value">{formatCurrency(card.value)}</p>
          <p className="summary-detail">{card.detail}</p>
        </article>
      ))}
    </section>
  );
}

function formatCurrency(value) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export { formatCurrency };
export default SummaryCards;

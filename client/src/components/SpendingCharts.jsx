import { formatCurrency } from "./SummaryCards.jsx";

const chartColors = ["#6c63e8", "#32a98a", "#efa967", "#e77783", "#5687db", "#a274c7"];

function SpendingCharts({ categoryTotals, monthlyTotals }) {
  const categoryMax = Math.max(...categoryTotals.map((item) => item.amount), 1);
  const monthlyMax = Math.max(...monthlyTotals.map((item) => item.amount), 1);

  return (
    <section aria-label="Spending summaries" className="charts-grid">
      <article className="panel chart-panel">
        <div className="panel-heading">
          <div><p className="eyebrow">Your breakdown</p><h2>By category</h2></div>
          <span className="panel-caption">All time</span>
        </div>
        {categoryTotals.length ? (
          <div className="category-chart">
            {categoryTotals.slice(0, 6).map((item, index) => (
              <div className="category-row" key={item.category}>
                <div className="category-row-heading">
                  <span className="category-name"><i style={{ backgroundColor: chartColors[index % chartColors.length] }} />{item.category}</span>
                  <strong>{formatCurrency(item.amount)}</strong>
                </div>
                <div aria-label={`${item.category}: ${Math.round((item.amount / categoryMax) * 100)}%`} className="progress-track" role="img">
                  <span style={{ width: `${(item.amount / categoryMax) * 100}%`, backgroundColor: chartColors[index % chartColors.length] }} />
                </div>
              </div>
            ))}
          </div>
        ) : <p className="chart-empty">Add an expense to see your categories.</p>}
      </article>
      <article className="panel chart-panel">
        <div className="panel-heading">
          <div><p className="eyebrow">Spending over time</p><h2>Monthly trend</h2></div>
          <span className="panel-caption">Last 6 months</span>
        </div>
        <div aria-label="Monthly spending chart" className="bar-chart" role="img">
          {monthlyTotals.map((month) => (
            <div className="bar-column" key={month.key}>
              <span className="bar-value">{month.amount ? formatCurrency(month.amount) : ""}</span>
              <div className="bar-track">
                <span className={month.amount ? "bar-fill" : "bar-fill bar-zero"} style={{ height: `${month.amount ? Math.max((month.amount / monthlyMax) * 100, 4) : 2}%` }} />
              </div>
              <span className="bar-label">{month.label}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

export default SpendingCharts;

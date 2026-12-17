import { useAuth } from '../auth.jsx';

// All figures below are sample data for layout purposes only.
const STATS = [
  { label: 'Total Orders', value: '3,482', icon: 'bi-bag-check', cls: 'i1', note: '+6.2% vs last month' },
  { label: 'Revenue', value: '$126,480', icon: 'bi-currency-dollar', cls: 'i2', note: '+9.8% vs last month' },
  { label: 'Customers', value: '137', icon: 'bi-people', cls: 'i3', note: '212 new this week' },
  { label: 'Low Stock Items', value: '9', icon: 'bi-exclamation-triangle', cls: 'i4', note: 'Restock needed' },
];
const MONTHS = [['Jul', 52], ['Aug', 60], ['Sep', 57], ['Oct', 68], ['Nov', 74], ['Dec', 86]];
const ROWS = [
  { id: 'ORD-10482', customer: 'Customer A', date: 'Dec 16', status: 'Delivered', cls: 'ok' },
  { id: 'ORD-10481', customer: 'Customer B', date: 'Dec 16', status: 'Processing', cls: 'wait' },
  { id: 'ORD-10477', customer: 'Customer C', date: 'Dec 15', status: 'Shipped', cls: 'review' },
  { id: 'ORD-10470', customer: 'Customer D', date: 'Dec 15', status: 'Delivered', cls: 'ok' },
  { id: 'ORD-10466', customer: 'Customer E', date: 'Dec 14', status: 'Delivered', cls: 'ok' },
];

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h3 className="mb-1 text-brand">Welcome, {user.name.split(' ')[0]}</h3>
          <div className="text-secondary">Here is a snapshot of your store this month.</div>
        </div>
        <button className="btn btn-primary"><i className="bi bi-download me-2" />Export report</button>
      </div>

      <div className="alert alert-light border-0 small text-secondary mb-4">
        <i className="bi bi-info-circle me-2" />Sample data is shown. Connect your API to display live store metrics.
      </div>

      <div className="row g-3 mb-4">
        {STATS.map((s) => (
          <div className="col-sm-6 col-xl-3" key={s.label}>
            <div className="card stat-card"><div className="card-body d-flex gap-3 align-items-center">
              <div className={`stat-icon ${s.cls}`}><i className={`bi ${s.icon}`} /></div>
              <div>
                <div className="text-secondary small">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className="small text-secondary">{s.note}</div>
              </div>
            </div></div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-lg-5">
          <div className="panel h-100">
            <div className="panel-head"><h5>Monthly orders (hundreds)</h5></div>
            <div className="p-4">
              <div className="bars">
                {MONTHS.map(([m, v], i) => (
                  <div key={m} className={`bar ${i === MONTHS.length - 1 ? 'latest' : ''}`} style={{ height: `${v}%` }} title={`${m}: ${v}`} />
                ))}
              </div>
              <div className="bars-x">{MONTHS.map(([m]) => <span key={m}>{m}</span>)}</div>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="panel h-100">
            <div className="panel-head"><h5>Recent orders</h5><a href="#" className="small text-decoration-none" onClick={(e) => e.preventDefault()}>View all</a></div>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead><tr><th className="ps-4">Order</th><th>Customer</th><th>Date</th><th className="pe-4">Status</th></tr></thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.id}>
                      <td className="ps-4 fw-medium">{r.id}</td>
                      <td>{r.customer}</td>
                      <td className="text-secondary">{r.date}</td>
                      <td className="pe-4"><span className={`pill ${r.cls}`}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

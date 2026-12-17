const Wordmark = ({ light }) => (
  <div className="d-flex align-items-center gap-2 font-display fs-4" style={{ color: light ? '#fff' : 'var(--brand)' }}>
    <i className="bi bi-hexagon-fill" />
    <span>Shop</span>
  </div>
);

const points = [
  { icon: 'bi-graph-up-arrow', title: 'Shop with confidence', text: 'Browse, compare and buy from thousands of products.' },
  { icon: 'bi-shield-check', title: 'Secure checkout', text: 'Protected accounts and safe, encrypted payments.' },
  { icon: 'bi-cpu', title: 'Fast delivery', text: 'Track every order from checkout to your door.' },
];

export default function AuthLayout({ children }) {
  return (
    <div className="auth-shell row g-0">
      <aside className="col-lg-5 col-xl-6 d-none d-lg-flex auth-hero flex-column justify-content-between p-5">
        <Wordmark light />
        <div style={{ maxWidth: 520 }}>
          <h1 className="mb-4">Everything you love, delivered to your door.</h1>
          {points.map((p) => (
            <div className="hero-point" key={p.title}>
              <div className="icon"><i className={`bi ${p.icon}`} /></div>
              <div>
                <div className="fw-semibold">{p.title}</div>
                <div className="small" style={{ opacity: 0.8 }}>{p.text}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="small" style={{ opacity: 0.7 }}>&copy; {new Date().getFullYear()} Your Store</div>
      </aside>

      <main className="col-12 col-lg-7 col-xl-6 d-flex align-items-center justify-content-center bg-white p-4 p-md-5">
        <div className="auth-card">
          <div className="d-lg-none mb-4"><Wordmark /></div>
          {children}
        </div>
      </main>
    </div>
  );
}

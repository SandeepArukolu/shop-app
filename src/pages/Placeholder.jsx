export default function Placeholder({ title, icon }) {
  return (
    <div className="panel text-center py-5 px-3">
      <div className="stat-icon i1 mx-auto mb-3" style={{ width: 64, height: 64, fontSize: '1.8rem' }}>
        <i className={`bi ${icon}`} />
      </div>
      <h4 className="text-brand">{title}</h4>
      <p className="text-secondary mb-0">This section is ready to be built out.</p>
    </div>
  );
}

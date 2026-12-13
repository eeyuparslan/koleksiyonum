import { TYPES } from '../utils/constants'

export default function StatsCards({ items }) {
  const total = items.length
  const done = items.filter((i) => i.status === 'done').length
  const rated = items.filter((i) => i.rating > 0)
  const average = rated.length
    ? (rated.reduce((sum, i) => sum + i.rating, 0) / rated.length).toFixed(1)
    : '-'

  return (
    <div className="row g-3 mb-4">
      <div className="col-6 col-lg-3">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <small className="text-muted">Toplam kayıt</small>
            <div className="fs-2 fw-bold">{total}</div>
          </div>
        </div>
      </div>

      <div className="col-6 col-lg-3">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <small className="text-muted">Biten</small>
            <div className="fs-2 fw-bold text-success">{done}</div>
          </div>
        </div>
      </div>

      <div className="col-6 col-lg-3">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <small className="text-muted">Ortalama puan</small>
            <div className="fs-2 fw-bold text-warning">
              <i className="bi bi-star-fill me-1 fs-5"></i>
              {average}
            </div>
          </div>
        </div>
      </div>

      <div className="col-6 col-lg-3">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <small className="text-muted d-block mb-1">Tür dağılımı</small>
            {Object.entries(TYPES).map(([key, t]) => (
              <span key={key} className={`badge text-bg-${t.color} me-1`}>
                <i className={`bi ${t.icon} me-1`}></i>
                {items.filter((i) => i.type === key).length}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
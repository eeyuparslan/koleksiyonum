import { TYPES, STATUSES } from '../utils/constants'

export const DEFAULT_FILTERS = {
  search: '',
  type: 'all',
  status: 'all',
  sort: 'newest',
}

export default function FilterBar({ filters, onChange, resultCount }) {
  const update = (e) => onChange({ ...filters, [e.target.name]: e.target.value })

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <div className="row g-2 align-items-end">
          <div className="col-12 col-md-4">
            <label className="form-label small mb-1">Ara</label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-search"></i>
              </span>
              <input
                className="form-control"
                name="search"
                placeholder="Başlık veya yönetmen/yazar..."
                value={filters.search}
                onChange={update}
              />
            </div>
          </div>

          <div className="col-6 col-md-2">
            <label className="form-label small mb-1">Tür</label>
            <select className="form-select" name="type" value={filters.type} onChange={update}>
              <option value="all">Hepsi</option>
              {Object.entries(TYPES).map(([key, t]) => (
                <option key={key} value={key}>{t.label}</option>
              ))}
            </select>
          </div>

          <div className="col-6 col-md-2">
            <label className="form-label small mb-1">Durum</label>
            <select className="form-select" name="status" value={filters.status} onChange={update}>
              <option value="all">Hepsi</option>
              {Object.entries(STATUSES).map(([key, s]) => (
                <option key={key} value={key}>{s.label}</option>
              ))}
            </select>
          </div>

          <div className="col-8 col-md-3">
            <label className="form-label small mb-1">Sırala</label>
            <select className="form-select" name="sort" value={filters.sort} onChange={update}>
              <option value="newest">En yeni eklenen</option>
              <option value="rating">Puan (yüksekten düşüğe)</option>
              <option value="title">Başlık (A-Z)</option>
              <option value="year">Yıl (yeniden eskiye)</option>
            </select>
          </div>

          <div className="col-4 col-md-1">
            <button
              className="btn btn-outline-secondary w-100"
              title="Filtreleri temizle"
              onClick={() => onChange(DEFAULT_FILTERS)}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        </div>
        <small className="text-muted d-block mt-2">{resultCount} sonuç</small>
      </div>
    </div>
  )
}
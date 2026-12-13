import { TYPES, STATUSES } from '../utils/constants'
import StarRating from './StarRating'

export default function ItemCard({ item, onRatingChange, onDelete, onEdit }) {
  const type = TYPES[item.type]
  const status = STATUSES[item.status]

  return (
    <div className="card h-100 shadow-sm">
      {item.coverUrl ? (
        <img
          src={item.coverUrl}
          alt={item.title}
          className="card-img-top"
          style={{ height: '220px', objectFit: 'cover' }}
        />
      ) : (
        <div
          className={`d-flex align-items-center justify-content-center bg-${type.color}-subtle text-${type.color}`}
          style={{ height: '220px' }}
        >
          <i className={`bi ${type.icon}`} style={{ fontSize: '4rem' }}></i>
        </div>
      )}

      <div className="card-body">
        <div className="mb-2">
          <span className={`badge text-bg-${type.color} me-1`}>
            <i className={`bi ${type.icon} me-1`}></i>
            {type.label}
          </span>
          <span className={`badge text-bg-${status.color}`}>{status.label}</span>
        </div>

        <h5 className="card-title mb-1">{item.title}</h5>
        <p className="text-muted small mb-2">
          {item.creator || 'Bilinmiyor'}
          {item.year ? ` • ${item.year}` : ''}
        </p>

        <StarRating
          value={item.rating}
          onChange={(n) => onRatingChange(item.id, n)}
        />
      </div>

      <div className="card-footer bg-transparent border-0 text-end">
        <button
          className="btn btn-sm btn-outline-primary me-1"
          onClick={() => onEdit(item)}
        >
          <i className="bi bi-pencil"></i>
        </button>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => {
            if (window.confirm(`"${item.title}" silinsin mi?`)) onDelete(item.id)
          }}
        >
          <i className="bi bi-trash"></i>
        </button>
      </div>
    </div>
  )
}
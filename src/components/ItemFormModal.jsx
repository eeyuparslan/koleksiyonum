import { useState, useEffect } from 'react'
import { TYPES, STATUSES } from '../utils/constants'
import StarRating from './StarRating'

const EMPTY_FORM = {
  title: '',
  type: 'film',
  status: 'planned',
  rating: 0,
  creator: '',
  year: '',
  coverUrl: '',
  notes: '',
}

export default function ItemFormModal({ item, onSave, onClose }) {
  // item doluysa düzenleme, null ise yeni kayıt
  const [form, setForm] = useState(item ? { ...item } : EMPTY_FORM)
  const [error, setError] = useState('')

  // Esc tuşu ile kapatma
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Başlık zorunludur.')
      return
    }
    onSave({
      ...form,
      title: form.title.trim(),
      creator: form.creator.trim(),
      coverUrl: form.coverUrl.trim(),
      year: form.year ? Number(form.year) : '',
    })
  }

  return (
    <div
      className="modal d-block"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-dialog-scrollable"
        onClick={(e) => e.stopPropagation()}
      >
        <form className="modal-content" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title">
              {item ? 'Kaydı düzenle' : 'Yeni kayıt ekle'}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            {error && <div className="alert alert-danger py-2">{error}</div>}

            <div className="mb-3">
              <label className="form-label">Başlık *</label>
              <input
                className="form-control"
                name="title"
                value={form.title}
                onChange={handleChange}
                autoFocus
              />
            </div>

            <div className="row">
              <div className="col-6 mb-3">
                <label className="form-label">Tür</label>
                <select
                  className="form-select"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  {Object.entries(TYPES).map(([key, t]) => (
                    <option key={key} value={key}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div className="col-6 mb-3">
                <label className="form-label">Durum</label>
                <select
                  className="form-select"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  {Object.entries(STATUSES).map(([key, s]) => (
                    <option key={key} value={key}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="row">
              <div className="col-8 mb-3">
                <label className="form-label">Yönetmen / Yazar</label>
                <input
                  className="form-control"
                  name="creator"
                  value={form.creator}
                  onChange={handleChange}
                />
              </div>
              <div className="col-4 mb-3">
                <label className="form-label">Yıl</label>
                <input
                  type="number"
                  className="form-control"
                  name="year"
                  min="1000"
                  max="2100"
                  value={form.year}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Kapak görseli linki</label>
              <input
                type="url"
                className="form-control"
                name="coverUrl"
                placeholder="https://..."
                value={form.coverUrl}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label d-block">Puan</label>
              <StarRating
                value={form.rating}
                onChange={(n) => setForm({ ...form, rating: n })}
              />
            </div>

            <div className="mb-1">
              <label className="form-label">Notlarım</label>
              <textarea
                className="form-control"
                rows="3"
                name="notes"
                value={form.notes}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
              Vazgeç
            </button>
            <button type="submit" className="btn btn-success">
              <i className="bi bi-check-lg me-1"></i>
              {item ? 'Güncelle' : 'Kaydet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
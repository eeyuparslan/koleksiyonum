import { useRef } from 'react'

export default function Header({ onAdd, onExport, onImport }) {
  const fileInput = useRef(null)

  return (
    <header className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-4 pb-3 border-bottom">
      <div>
        <h1 className="h2 mb-0 text-primary">
          <i className="bi bi-collection-play me-2"></i>Koleksiyonum
        </h1>
        <small className="text-muted">Film, dizi ve kitap koleksiyonum</small>
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-outline-secondary" onClick={onExport} title="Yedeği indir">
          <i className="bi bi-download"></i>
        </button>
        <button
          className="btn btn-outline-secondary"
          onClick={() => fileInput.current.click()}
          title="Yedekten yükle"
        >
          <i className="bi bi-upload"></i>
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          className="d-none"
          onChange={(e) => {
            onImport(e.target.files[0])
            e.target.value = ''
          }}
        />
        <button className="btn btn-success" onClick={onAdd}>
          <i className="bi bi-plus-lg me-1"></i> Yeni kayıt
        </button>
      </div>
    </header>
  )
}
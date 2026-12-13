import ItemCard from './ItemCard'

export default function ItemGrid({ items, onRatingChange, onDelete, onEdit, onLoadSamples }) {  if (items.length === 0) {
    return (
      <div className="text-center text-muted py-5">
        <i className="bi bi-inbox" style={{ fontSize: '3rem' }}></i>
        <p className="mt-2">Koleksiyonun henüz boş.</p>
        <button className="btn btn-outline-primary" onClick={onLoadSamples}>
          Örnek kayıtları yükle
        </button>
      </div>
    )
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
      {items.map((item) => (
        <div className="col" key={item.id}>
                    <ItemCard
            item={item}
            onRatingChange={onRatingChange}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        </div>
      ))}
    </div>
  )
}
export default function StarRating({ value, onChange }) {
  return (
    <div className="text-warning" aria-label={`Puan: ${value}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i
          key={n}
          className={`bi ${n <= value ? 'bi-star-fill' : 'bi-star'} me-1`}
          style={{ cursor: onChange ? 'pointer' : 'default' }}
          onClick={() => onChange && onChange(n === value ? 0 : n)}
        ></i>
      ))}
    </div>
  )
}
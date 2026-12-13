// Tür bilgileri: etiket, Bootstrap ikonu ve rozet rengi
export const TYPES = {
  film: { label: 'Film', icon: 'bi-film', color: 'danger' },
  dizi: { label: 'Dizi', icon: 'bi-tv', color: 'info' },
  kitap: { label: 'Kitap', icon: 'bi-book', color: 'warning' },
}

// Durum bilgileri
export const STATUSES = {
  planned: { label: 'Planlandı', color: 'secondary' },
  'in-progress': { label: 'Devam ediyor', color: 'primary' },
  done: { label: 'Bitti', color: 'success' },
}

// İlk açılışta boş görünmesin diye örnek kayıtlar
export const SAMPLE_ITEMS = [
  {
    id: 1,
    title: 'Inception',
    type: 'film',
    status: 'done',
    rating: 5,
    creator: 'Christopher Nolan',
    year: 2010,
    coverUrl: '',
    notes: 'Sonu çok iyiydi.',
    createdAt: '2026-12-13',
  },
  {
    id: 2,
    title: 'Breaking Bad',
    type: 'dizi',
    status: 'in-progress',
    rating: 4,
    creator: 'Vince Gilligan',
    year: 2008,
    coverUrl: '',
    notes: '',
    createdAt: '2026-12-13',
  },
  {
    id: 3,
    title: 'Sefiller',
    type: 'kitap',
    status: 'planned',
    rating: 0,
    creator: 'Victor Hugo',
    year: 1862,
    coverUrl: '',
    notes: '',
    createdAt: '2026-12-13',
  },
]
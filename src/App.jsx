import { useState, useMemo } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import { SAMPLE_ITEMS } from './utils/constants'
import Header from './components/Header'
import StatsCards from './components/StatsCards'
import FilterBar, { DEFAULT_FILTERS } from './components/FilterBar'
import ItemGrid from './components/ItemGrid'
import ItemFormModal from './components/ItemFormModal'

function App() {
  const [items, setItems] = useLocalStorage('koleksiyonum-items', SAMPLE_ITEMS)
  const [form, setForm] = useState({ open: false, item: null })
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  const openAddForm = () => setForm({ open: true, item: null })
  const openEditForm = (item) => setForm({ open: true, item })
  const closeForm = () => setForm({ open: false, item: null })

  const handleSave = (data) => {
    if (data.id) {
      setItems(items.map((it) => (it.id === data.id ? data : it)))
    } else {
      const newItem = {
        ...data,
        id: Date.now(),
        createdAt: new Date().toISOString().slice(0, 10),
      }
      setItems([newItem, ...items])
    }
    closeForm()
  }

  const handleRatingChange = (id, rating) => {
    setItems(items.map((item) => (item.id === id ? { ...item, rating } : item)))
  }

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `koleksiyonum-yedek-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result)
        const valid =
          Array.isArray(data) &&
          data.every((it) => it && it.id && it.title && it.type && it.status)
        if (!valid) throw new Error('Geçersiz biçim')
        if (window.confirm(`${data.length} kayıt yüklenecek. Mevcut koleksiyonun üzerine yazılsın mı?`)) {
          setItems(data)
        }
      } catch {
        alert('Bu dosya geçerli bir Koleksiyonum yedeği değil.')
      }
    }
    reader.readAsText(file)
  }

  const visibleItems = useMemo(() => {
    const q = filters.search.trim().toLowerCase()

    const result = items.filter((item) => {
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.creator || '').toLowerCase().includes(q)
      const matchType = filters.type === 'all' || item.type === filters.type
      const matchStatus = filters.status === 'all' || item.status === filters.status
      return matchSearch && matchType && matchStatus
    })

    const sorters = {
      newest: (a, b) => b.id - a.id,
      rating: (a, b) => b.rating - a.rating,
      title: (a, b) => a.title.localeCompare(b.title, 'tr'),
      year: (a, b) => (b.year || 0) - (a.year || 0),
    }

    return [...result].sort(sorters[filters.sort])
  }, [items, filters])

  const hasFilters =
    filters.search !== '' || filters.type !== 'all' || filters.status !== 'all'

  return (
    <div className="container py-4">
      <Header onAdd={openAddForm} onExport={handleExport} onImport={handleImport} />
      <StatsCards items={items} />
      <FilterBar
        filters={filters}
        onChange={setFilters}
        resultCount={visibleItems.length}
      />
      <ItemGrid
        items={visibleItems}
        hasFilters={hasFilters}
        onRatingChange={handleRatingChange}
        onDelete={handleDelete}
        onEdit={openEditForm}
        onLoadSamples={() => setItems(SAMPLE_ITEMS)}
      />

      {form.open && (
        <ItemFormModal
          key={form.item ? form.item.id : 'new'}
          item={form.item}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}
    </div>
  )
}

export default App
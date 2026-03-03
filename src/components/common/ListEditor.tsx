import type { ReactNode } from 'react'

interface ListEditorProps<T> {
  items: T[]
  onChange: (items: T[]) => void
  renderItem: (item: T, index: number, onChange: (item: T) => void) => ReactNode
  createItem: () => T
  addLabel?: string
}

export default function ListEditor<T>({ items, onChange, renderItem, createItem, addLabel = '➕ Agregar' }: ListEditorProps<T>) {
  const updateItem = (index: number, item: T) => {
    const next = [...items]
    next[index] = item
    onChange(next)
  }
  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index))
  }
  const addItem = () => {
    onChange([...items, createItem()])
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <div key={i} className="relative border border-gray-200 rounded-lg p-3 bg-gray-50">
          {renderItem(item, i, (updated) => updateItem(i, updated))}
          <button
            onClick={() => removeItem(i)}
            className="absolute top-2 right-2 text-red-400 hover:text-red-600 text-lg leading-none"
            title="Eliminar"
          >
            🗑️
          </button>
        </div>
      ))}
      <button
        onClick={addItem}
        className="text-sm text-blue-600 hover:text-blue-700 font-medium py-2 border border-dashed border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
      >
        {addLabel}
      </button>
    </div>
  )
}

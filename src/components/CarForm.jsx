import { useState } from 'react'
import { slugify } from '../utils/slugify.js'

export default function CarForm({ cars, onAdd }) {
  const [manufacturer, setManufacturer] = useState('')
  const [model, setModel] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const manufacturerTrimmed = manufacturer.trim()
    const modelTrimmed = model.trim()
    if (!manufacturerTrimmed || !modelTrimmed) {
      setError('Preencha fabricante e modelo.')
      return
    }

    const id = slugify(`${manufacturerTrimmed}-${modelTrimmed}`)
    if (cars.some((c) => c.id === id)) {
      setError('Esse carro já está no catálogo.')
      return
    }

    onAdd({ id, manufacturer: manufacturerTrimmed, model: modelTrimmed })
    setManufacturer('')
    setModel('')
  }

  return (
    <form className="catalog-form" onSubmit={handleSubmit}>
      <label>
        Fabricante
        <input
          type="text"
          placeholder="Ex: Toyota"
          value={manufacturer}
          onChange={(e) => setManufacturer(e.target.value)}
        />
      </label>
      <label>
        Modelo
        <input
          type="text"
          placeholder="Ex: Supra RZ (1998)"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit">Adicionar carro</button>
    </form>
  )
}

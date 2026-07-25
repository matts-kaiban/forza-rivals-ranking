import { useState } from 'react'
import { EVENT_TYPES } from '../data/tracks.js'
import { slugify } from '../utils/slugify.js'

export default function TrackForm({ tracks, onAdd }) {
  const [name, setName] = useState('')
  const [eventType, setEventType] = useState(EVENT_TYPES[0])
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const nameTrimmed = name.trim()
    if (!nameTrimmed) {
      setError('Preencha o nome da pista.')
      return
    }

    const id = slugify(nameTrimmed)
    if (tracks.some((t) => t.id === id)) {
      setError('Essa pista já está no catálogo.')
      return
    }

    onAdd({ id, name: nameTrimmed, eventType })
    setName('')
  }

  return (
    <form className="catalog-form" onSubmit={handleSubmit}>
      <label>
        Nome da pista
        <input
          type="text"
          placeholder="Ex: Tokyo Docks Circuit"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label>
        Tipo de evento
        <select value={eventType} onChange={(e) => setEventType(e.target.value)}>
          {EVENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit">Adicionar pista</button>
    </form>
  )
}

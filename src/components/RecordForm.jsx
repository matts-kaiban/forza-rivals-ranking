import { useMemo, useState } from 'react'
import { CARS } from '../data/cars.js'
import { TRACKS } from '../data/tracks.js'
import { COLORS } from '../data/colors.js'
import { CLASSES } from '../data/classes.js'
import { parseTimeToMs } from '../utils/time.js'
import { isNewPersonalBest } from '../utils/ranking.js'
import { addRecord } from '../storage/recordsStore.js'

const MANUFACTURERS = [...new Set(CARS.map((c) => c.manufacturer))].sort()

export default function RecordForm({ records, onRecordAdded }) {
  const [classId, setClassId] = useState('')
  const [manufacturer, setManufacturer] = useState('')
  const [carId, setCarId] = useState('')
  const [color, setColor] = useState('')
  const [trackId, setTrackId] = useState('')
  const [timeInput, setTimeInput] = useState('')
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState(null)

  const modelsForManufacturer = useMemo(
    () => CARS.filter((c) => c.manufacturer === manufacturer),
    [manufacturer]
  )

  function handleManufacturerChange(value) {
    setManufacturer(value)
    setCarId('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setFeedback(null)

    if (!classId || !manufacturer || !carId || !color || !trackId || !timeInput) {
      setError('Preencha todos os campos antes de salvar.')
      return
    }

    const timeMs = parseTimeToMs(timeInput)
    if (timeMs === null) {
      setError('Tempo inválido. Use o formato mm:ss.mmm (ex: 1:32.450).')
      return
    }

    const candidate = { carId, color, trackId, class: classId, timeMs }
    const isPB = isNewPersonalBest(records, candidate)
    const saved = addRecord(candidate)
    onRecordAdded(saved)

    const car = CARS.find((c) => c.id === carId)
    setFeedback({
      isPB,
      message: isPB
        ? `Novo recorde pessoal! ${car.manufacturer} ${car.model} nessa pista/classe.`
        : 'Tempo salvo (ainda não bateu seu recorde nessa combinação).',
    })
    setTimeInput('')
  }

  return (
    <form className="record-form" onSubmit={handleSubmit}>
      <h2>Registrar tempo</h2>

      <label>
        Classe
        <select value={classId} onChange={(e) => setClassId(e.target.value)}>
          <option value="">Selecione a classe</option>
          {CLASSES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label} ({c.piRange} PI)
            </option>
          ))}
        </select>
      </label>

      <label>
        Fabricante
        <select value={manufacturer} onChange={(e) => handleManufacturerChange(e.target.value)}>
          <option value="">Selecione o fabricante</option>
          {MANUFACTURERS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </label>

      <label>
        Modelo
        <select value={carId} onChange={(e) => setCarId(e.target.value)} disabled={!manufacturer}>
          <option value="">Selecione o modelo</option>
          {modelsForManufacturer.map((c) => (
            <option key={c.id} value={c.id}>
              {c.model}
            </option>
          ))}
        </select>
      </label>

      <label>
        Cor
        <select value={color} onChange={(e) => setColor(e.target.value)}>
          <option value="">Selecione a cor</option>
          {COLORS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Pista
        <select value={trackId} onChange={(e) => setTrackId(e.target.value)}>
          <option value="">Selecione a pista</option>
          {TRACKS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} ({t.eventType})
            </option>
          ))}
        </select>
      </label>

      <label>
        Tempo (mm:ss.mmm)
        <input
          type="text"
          placeholder="1:32.450"
          value={timeInput}
          onChange={(e) => setTimeInput(e.target.value)}
        />
      </label>

      {error && <p className="form-error">{error}</p>}
      {feedback && (
        <p className={feedback.isPB ? 'form-feedback pb' : 'form-feedback'}>{feedback.message}</p>
      )}

      <button type="submit">Salvar tempo</button>
    </form>
  )
}

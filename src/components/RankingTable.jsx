import { useMemo, useState } from 'react'
import { TRACKS } from '../data/tracks.js'
import { CLASSES } from '../data/classes.js'
import { getBestTimesForTrack } from '../utils/ranking.js'
import { formatMsToTime } from '../utils/time.js'

export default function RankingTable({ records }) {
  const [trackId, setTrackId] = useState(TRACKS[0]?.id ?? '')
  const [classId, setClassId] = useState('')
  const [showAll, setShowAll] = useState(false)

  const entries = useMemo(
    () => getBestTimesForTrack(records, trackId, classId || null, showAll ? Infinity : 5),
    [records, trackId, classId, showAll]
  )

  return (
    <section className="ranking">
      <h2>Ranking por pista</h2>

      <div className="ranking-filters">
        <label>
          Pista
          <select value={trackId} onChange={(e) => setTrackId(e.target.value)}>
            {TRACKS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.eventType})
              </option>
            ))}
          </select>
        </label>

        <label>
          Classe
          <select value={classId} onChange={(e) => setClassId(e.target.value)}>
            <option value="">Todas as classes</option>
            {CLASSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label className="checkbox">
          <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} />
          Mostrar todos (além do top 5)
        </label>
      </div>

      {entries.length === 0 ? (
        <p className="empty-state">Nenhum tempo registrado ainda nessa combinação.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Carro</th>
              <th>Cor</th>
              {!classId && <th>Classe</th>}
              <th>Tempo</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={entry.id}>
                <td>{index + 1}</td>
                <td>{entry.car ? `${entry.car.manufacturer} ${entry.car.model}` : entry.carId}</td>
                <td>{entry.colorInfo?.label ?? entry.color}</td>
                {!classId && <td>{entry.class}</td>}
                <td>{formatMsToTime(entry.timeMs)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

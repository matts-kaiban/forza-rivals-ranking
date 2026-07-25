import { useMemo, useState } from 'react'
import { CLASSES } from '../data/classes.js'
import { getClassRanking } from '../utils/ranking.js'

export default function ClassRankingTable({ records, cars }) {
  const [classId, setClassId] = useState(CLASSES[0]?.id ?? '')

  const entries = useMemo(() => getClassRanking(records, classId, cars), [records, classId, cars])

  return (
    <section className="ranking">
      <h2>Ranking por classe</h2>
      <p className="ranking-hint">
        Ordenado pela média de colocação entre as pistas já disputadas nessa classe (empate:
        mais vitórias, depois mais pódios, depois melhor colocação individual).
      </p>

      <div className="ranking-filters">
        <label>
          Classe
          <select value={classId} onChange={(e) => setClassId(e.target.value)}>
            {CLASSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label} ({c.piRange} PI)
              </option>
            ))}
          </select>
        </label>
      </div>

      {entries.length === 0 ? (
        <p className="empty-state">Nenhum tempo registrado ainda nessa classe.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Carro</th>
              <th>Cor</th>
              <th>Média</th>
              <th>Vitórias</th>
              <th>Pódios</th>
              <th>Pistas</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={`${entry.carId}::${entry.color}`}>
                <td>{index + 1}</td>
                <td>{entry.car ? `${entry.car.manufacturer} ${entry.car.model}` : entry.carId}</td>
                <td>{entry.colorInfo?.label ?? entry.color}</td>
                <td>{entry.averagePosition.toFixed(2)}</td>
                <td>{entry.wins}</td>
                <td>{entry.podiums}</td>
                <td>{entry.tracksCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

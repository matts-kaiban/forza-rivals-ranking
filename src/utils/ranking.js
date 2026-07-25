import { CARS } from '../data/cars.js'
import { COLORS } from '../data/colors.js'

// Cor faz parte da identidade do carro pro ranking (ex: Supra vermelha e
// Supra azul contam como entradas separadas).
function buildKey(record) {
  return `${record.carId}::${record.color}`
}

// classId === null mostra todas as classes misturadas (cada linha exibe a
// classe usada); classId definido restringe à mesma classe.
export function getBestTimesForTrack(records, trackId, classId, limit = 5) {
  const filtered = records.filter(
    (r) => r.trackId === trackId && (classId ? r.class === classId : true)
  )

  const bestByBuild = new Map()
  for (const r of filtered) {
    const key = buildKey(r)
    const current = bestByBuild.get(key)
    if (!current || r.timeMs < current.timeMs) {
      bestByBuild.set(key, r)
    }
  }

  return Array.from(bestByBuild.values())
    .sort((a, b) => a.timeMs - b.timeMs)
    .slice(0, limit)
    .map((r) => ({
      ...r,
      car: CARS.find((c) => c.id === r.carId),
      colorInfo: COLORS.find((c) => c.id === r.color),
    }))
}

// Ranking por classe: tempos de pistas diferentes não são comparáveis
// diretamente (uma pista mais longa sempre dá tempos maiores), então em vez
// de somar/comparar tempos brutos, cada pista vira uma "prova" que dá uma
// colocação (1º, 2º...) pra cada build (carro + cor) testado nela — só a
// melhor tentativa de cada build por pista conta. O ranking geral da classe
// ordena pela média de colocação entre as pistas disputadas, com empate
// resolvido por nº de vitórias, depois nº de pódios (top 3), depois melhor
// colocação individual.
export function getClassRanking(records, classId) {
  const classRecords = records.filter((r) => r.class === classId)

  const byTrack = new Map()
  for (const r of classRecords) {
    if (!byTrack.has(r.trackId)) byTrack.set(r.trackId, new Map())
    const byBuild = byTrack.get(r.trackId)
    const key = buildKey(r)
    const current = byBuild.get(key)
    if (!current || r.timeMs < current.timeMs) {
      byBuild.set(key, r)
    }
  }

  const stats = new Map()
  for (const byBuild of byTrack.values()) {
    const sorted = Array.from(byBuild.values()).sort((a, b) => a.timeMs - b.timeMs)
    sorted.forEach((record, index) => {
      const position = index + 1
      const key = buildKey(record)
      if (!stats.has(key)) {
        stats.set(key, {
          carId: record.carId,
          color: record.color,
          positions: [],
          wins: 0,
          podiums: 0,
          bestPosition: Infinity,
        })
      }
      const entry = stats.get(key)
      entry.positions.push(position)
      if (position === 1) entry.wins += 1
      if (position <= 3) entry.podiums += 1
      entry.bestPosition = Math.min(entry.bestPosition, position)
    })
  }

  return Array.from(stats.values())
    .map((entry) => ({
      ...entry,
      car: CARS.find((c) => c.id === entry.carId),
      colorInfo: COLORS.find((c) => c.id === entry.color),
      tracksCount: entry.positions.length,
      averagePosition: entry.positions.reduce((sum, p) => sum + p, 0) / entry.positions.length,
    }))
    .sort((a, b) => {
      if (a.averagePosition !== b.averagePosition) return a.averagePosition - b.averagePosition
      if (a.wins !== b.wins) return b.wins - a.wins
      if (a.podiums !== b.podiums) return b.podiums - a.podiums
      return a.bestPosition - b.bestPosition
    })
}

// PB é escopado por carro + cor + pista + classe, já que classe (build) e
// cor (identidade do carro) afetam o que conta como "o mesmo carro".
export function isNewPersonalBest(records, candidate) {
  const relevant = records.filter(
    (r) =>
      r.carId === candidate.carId &&
      r.color === candidate.color &&
      r.trackId === candidate.trackId &&
      r.class === candidate.class
  )
  if (relevant.length === 0) return true
  const bestExisting = Math.min(...relevant.map((r) => r.timeMs))
  return candidate.timeMs < bestExisting
}

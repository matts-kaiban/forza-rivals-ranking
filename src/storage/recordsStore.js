import { HISTORICAL_RECORDS } from '../data/historicalRecords.js'
import { supabase } from '../lib/supabaseClient.js'

const RECORDS_KEY = 'forza-rivals-records'
const PENDING_KEY = 'forza-rivals-pending-sync'

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function toRow(record) {
  return {
    id: record.id,
    car_id: record.carId,
    color: record.color,
    track_id: record.trackId,
    class: record.class,
    time_ms: record.timeMs,
    notes: record.notes ?? null,
    created_at: record.date,
  }
}

function fromRow(row) {
  return {
    id: row.id,
    carId: row.car_id,
    color: row.color,
    trackId: row.track_id,
    class: row.class,
    timeMs: row.time_ms,
    notes: row.notes ?? undefined,
    date: row.created_at,
  }
}

export function isSupabaseConfigured() {
  return supabase !== null
}

export function getPendingCount() {
  return readLocal(PENDING_KEY, []).length
}

// Leitura instantânea do cache local, sem rede e sem popular nada — usada pro
// estado inicial da UI antes de initialize() resolver.
export function loadRecords() {
  return readLocal(RECORDS_KEY, [])
}

function seedHistorical() {
  const seeded = HISTORICAL_RECORDS.map((r) => ({
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    ...r,
  }))
  writeLocal(RECORDS_KEY, seeded)
  writeLocal(PENDING_KEY, seeded.map((r) => r.id))
  return seeded
}

function mergeRemote(rows) {
  const local = loadRecords()
  const byId = new Map(local.map((r) => [r.id, r]))
  for (const row of rows) {
    byId.set(row.id, fromRow(row))
  }
  const merged = Array.from(byId.values())
  writeLocal(RECORDS_KEY, merged)
  return merged
}

// Chamado uma vez ao abrir o app. Decide entre popular com o histórico
// (só quando o Supabase está genuinamente vazio E este navegador nunca foi
// inicializado) ou trazer o que já existe remoto — assim abrir o app num
// navegador/dispositivo novo nunca duplica o histórico no banco.
export async function initialize() {
  const neverInitializedLocally = localStorage.getItem(RECORDS_KEY) === null

  if (supabase) {
    const { data, error } = await supabase.from('records').select('*')
    if (!error && data) {
      if (data.length > 0) {
        return mergeRemote(data)
      }
      if (neverInitializedLocally) {
        seedHistorical()
        await syncPending()
        return loadRecords()
      }
      await syncPending()
      return loadRecords()
    }
  }

  if (neverInitializedLocally) {
    return seedHistorical()
  }
  return loadRecords()
}

// Escreve local primeiro (nunca perde o tempo digitado) e dispara a
// sincronização em segundo plano. Se o Supabase estiver pausado/offline, o
// registro fica na fila e syncPending() tenta de novo mais tarde.
export function addRecord(record) {
  const records = loadRecords()
  const newRecord = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    ...record,
  }
  writeLocal(RECORDS_KEY, [...records, newRecord])
  enqueuePending(newRecord.id)
  return newRecord
}

// Best-effort: remove local na hora, tenta apagar remoto. Não há UI de
// exclusão hoje, então não existe reconciliação de "tombstone" — se o delete
// remoto falhar offline, um refreshFromRemote() futuro pode trazer o registro
// de volta.
export function deleteRecord(id) {
  const updated = loadRecords().filter((r) => r.id !== id)
  writeLocal(RECORDS_KEY, updated)
  removePending(id)
  if (supabase) {
    supabase.from('records').delete().eq('id', id).then(() => {})
  }
  return updated
}

function enqueuePending(id) {
  const pending = readLocal(PENDING_KEY, [])
  if (!pending.includes(id)) {
    writeLocal(PENDING_KEY, [...pending, id])
  }
}

function removePending(id) {
  writeLocal(
    PENDING_KEY,
    readLocal(PENDING_KEY, []).filter((p) => p !== id)
  )
}

// Tenta enviar pro Supabase tudo que ainda não confirmou sync. Falhas ficam
// na fila pra tentar de novo depois (banco pausado, sem internet, etc.) —
// upsert por id é seguro pra reenviar sem duplicar.
export async function syncPending() {
  if (!supabase) return
  const pending = readLocal(PENDING_KEY, [])
  if (pending.length === 0) return

  const records = readLocal(RECORDS_KEY, [])
  const byId = new Map(records.map((r) => [r.id, r]))
  const rows = pending
    .map((id) => byId.get(id))
    .filter(Boolean)
    .map(toRow)

  if (rows.length === 0) {
    writeLocal(PENDING_KEY, [])
    return
  }

  const { error } = await supabase.from('records').upsert(rows)
  if (!error) {
    writeLocal(PENDING_KEY, [])
  }
}

// Busca tudo do Supabase e funde com o cache local — é assim que um registro
// feito em outro dispositivo aparece aqui. Silencioso se offline/pausado
// (retorna só o que já tem local).
export async function refreshFromRemote() {
  if (!supabase) return loadRecords()
  const { data, error } = await supabase.from('records').select('*')
  if (error || !data) return loadRecords()
  return mergeRemote(data)
}

// Usado pelo retry ao reconectar (evento 'online'): reenvia pendências e
// já busca o que houver de novo remoto, numa passada só.
export async function syncAndRefresh() {
  await syncPending()
  return refreshFromRemote()
}

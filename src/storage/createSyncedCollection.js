import { supabase } from '../lib/supabaseClient.js'

// Mesmo padrão local-first + fila de retry usado em recordsStore.js, só que
// genérico — usado por carsStore.js e tracksStore.js pra não duplicar a
// lógica de sync/merge/retry. Cada item precisa ter um `id` estável (aqui é
// um slug legível, diferente do uuid usado nos registros de tempo).
export function createSyncedCollection({ table, storageKey, seedData, toRow, fromRow }) {
  const pendingKey = `${storageKey}-pending-sync`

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

  function isSupabaseConfigured() {
    return supabase !== null
  }

  function getPendingCount() {
    return readLocal(pendingKey, []).length
  }

  function load() {
    return readLocal(storageKey, [])
  }

  function seed() {
    writeLocal(storageKey, seedData)
    writeLocal(pendingKey, seedData.map((item) => item.id))
    return seedData
  }

  function mergeRemote(rows) {
    const local = load()
    const byId = new Map(local.map((item) => [item.id, item]))
    for (const row of rows) {
      byId.set(row.id, fromRow(row))
    }
    const merged = Array.from(byId.values())
    writeLocal(storageKey, merged)
    return merged
  }

  function enqueuePending(id) {
    const pending = readLocal(pendingKey, [])
    if (!pending.includes(id)) {
      writeLocal(pendingKey, [...pending, id])
    }
  }

  async function syncPending() {
    if (!supabase) return
    const pending = readLocal(pendingKey, [])
    if (pending.length === 0) return

    const items = load()
    const byId = new Map(items.map((item) => [item.id, item]))
    const rows = pending
      .map((id) => byId.get(id))
      .filter(Boolean)
      .map(toRow)

    if (rows.length === 0) {
      writeLocal(pendingKey, [])
      return
    }

    const { error } = await supabase.from(table).upsert(rows)
    if (!error) {
      writeLocal(pendingKey, [])
    }
  }

  async function refreshFromRemote() {
    if (!supabase) return load()
    const { data, error } = await supabase.from(table).select('*')
    if (error || !data) return load()
    return mergeRemote(data)
  }

  // Chamado uma vez ao abrir o app: só popula com o seed estático quando o
  // Supabase está genuinamente vazio E este navegador nunca inicializou —
  // evita duplicar o catálogo ao abrir num dispositivo novo.
  async function initialize() {
    const neverInitializedLocally = localStorage.getItem(storageKey) === null

    if (supabase) {
      const { data, error } = await supabase.from(table).select('*')
      if (!error && data) {
        if (data.length > 0) {
          return mergeRemote(data)
        }
        if (neverInitializedLocally) {
          seed()
          await syncPending()
          return load()
        }
        await syncPending()
        return load()
      }
    }

    if (neverInitializedLocally) {
      return seed()
    }
    return load()
  }

  function add(item) {
    const items = load()
    writeLocal(storageKey, [...items, item])
    enqueuePending(item.id)
    return item
  }

  async function syncAndRefresh() {
    await syncPending()
    return refreshFromRemote()
  }

  return {
    load,
    initialize,
    add,
    syncPending,
    refreshFromRemote,
    syncAndRefresh,
    isSupabaseConfigured,
    getPendingCount,
  }
}

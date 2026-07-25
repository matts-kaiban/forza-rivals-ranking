import { useEffect, useState } from 'react'
import RecordForm from './components/RecordForm.jsx'
import RankingTable from './components/RankingTable.jsx'
import ClassRankingTable from './components/ClassRankingTable.jsx'
import CatalogManager from './components/CatalogManager.jsx'
import {
  loadRecords,
  initialize,
  syncPending,
  syncAndRefresh,
  isSupabaseConfigured,
  getPendingCount,
} from './storage/recordsStore.js'
import { carsStore } from './storage/carsStore.js'
import { tracksStore } from './storage/tracksStore.js'
import './App.css'

function totalPendingCount() {
  return getPendingCount() + carsStore.getPendingCount() + tracksStore.getPendingCount()
}

function App() {
  const [records, setRecords] = useState(() => loadRecords())
  const [cars, setCars] = useState(() => carsStore.load())
  const [tracks, setTracks] = useState(() => tracksStore.load())
  const [view, setView] = useState('track')
  const [pendingCount, setPendingCount] = useState(() => totalPendingCount())
  const [syncing, setSyncing] = useState(false)

  useEffect(() => {
    async function runInitialSync() {
      if (!isSupabaseConfigured()) return
      setSyncing(true)
      const [recordsResult, carsResult, tracksResult] = await Promise.all([
        initialize(),
        carsStore.initialize(),
        tracksStore.initialize(),
      ])
      setRecords(recordsResult)
      setCars(carsResult)
      setTracks(tracksResult)
      setPendingCount(totalPendingCount())
      setSyncing(false)
    }

    async function runRetrySync() {
      if (!isSupabaseConfigured()) return
      setSyncing(true)
      const [recordsResult, carsResult, tracksResult] = await Promise.all([
        syncAndRefresh(),
        carsStore.syncAndRefresh(),
        tracksStore.syncAndRefresh(),
      ])
      setRecords(recordsResult)
      setCars(carsResult)
      setTracks(tracksResult)
      setPendingCount(totalPendingCount())
      setSyncing(false)
    }

    runInitialSync()
    window.addEventListener('online', runRetrySync)
    return () => window.removeEventListener('online', runRetrySync)
  }, [])

  async function handleRecordAdded(newRecord) {
    setRecords((prev) => [...prev, newRecord])
    setPendingCount(totalPendingCount())
    await syncPending()
    setPendingCount(totalPendingCount())
  }

  async function handleCarAdded(car) {
    carsStore.add(car)
    setCars((prev) => [...prev, car])
    setPendingCount(totalPendingCount())
    await carsStore.syncPending()
    setPendingCount(totalPendingCount())
  }

  async function handleTrackAdded(track) {
    tracksStore.add(track)
    setTracks((prev) => [...prev, track])
    setPendingCount(totalPendingCount())
    await tracksStore.syncPending()
    setPendingCount(totalPendingCount())
  }

  return (
    <div className="app">
      <header>
        <h1>Forza Horizon 6 — Ranking de Carros (Rivals)</h1>
        <p>Registre seus tempos e veja qual carro rende melhor em cada pista.</p>
        {isSupabaseConfigured() ? (
          <p className="sync-status">
            {syncing
              ? 'Sincronizando com o Supabase…'
              : pendingCount > 0
                ? `${pendingCount} item(ns) aguardando sincronizar (offline ou banco pausado)`
                : 'Sincronizado com o Supabase'}
          </p>
        ) : (
          <p className="sync-status">Supabase não configurado — salvando só neste navegador</p>
        )}
      </header>

      <main>
        <RecordForm records={records} cars={cars} tracks={tracks} onRecordAdded={handleRecordAdded} />

        <div className="ranking-tabs">
          <button type="button" className={view === 'track' ? 'active' : ''} onClick={() => setView('track')}>
            Por pista
          </button>
          <button type="button" className={view === 'class' ? 'active' : ''} onClick={() => setView('class')}>
            Por classe
          </button>
          <button
            type="button"
            className={view === 'catalog' ? 'active' : ''}
            onClick={() => setView('catalog')}
          >
            Catálogo
          </button>
        </div>

        {view === 'track' && <RankingTable records={records} cars={cars} tracks={tracks} />}
        {view === 'class' && <ClassRankingTable records={records} cars={cars} />}
        {view === 'catalog' && (
          <CatalogManager
            cars={cars}
            tracks={tracks}
            onCarAdded={handleCarAdded}
            onTrackAdded={handleTrackAdded}
          />
        )}
      </main>
    </div>
  )
}

export default App

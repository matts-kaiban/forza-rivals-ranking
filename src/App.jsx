import { useEffect, useState } from 'react'
import RecordForm from './components/RecordForm.jsx'
import RankingTable from './components/RankingTable.jsx'
import ClassRankingTable from './components/ClassRankingTable.jsx'
import {
  loadRecords,
  initialize,
  syncPending,
  syncAndRefresh,
  isSupabaseConfigured,
  getPendingCount,
} from './storage/recordsStore.js'
import './App.css'

function App() {
  const [records, setRecords] = useState(() => loadRecords())
  const [rankingView, setRankingView] = useState('track')
  const [pendingCount, setPendingCount] = useState(() => getPendingCount())
  const [syncing, setSyncing] = useState(false)

  useEffect(() => {
    async function runInitialSync() {
      if (!isSupabaseConfigured()) return
      setSyncing(true)
      setRecords(await initialize())
      setPendingCount(getPendingCount())
      setSyncing(false)
    }

    async function runRetrySync() {
      if (!isSupabaseConfigured()) return
      setSyncing(true)
      setRecords(await syncAndRefresh())
      setPendingCount(getPendingCount())
      setSyncing(false)
    }

    runInitialSync()
    window.addEventListener('online', runRetrySync)
    return () => window.removeEventListener('online', runRetrySync)
  }, [])

  async function handleRecordAdded(newRecord) {
    setRecords((prev) => [...prev, newRecord])
    setPendingCount(getPendingCount())
    await syncPending()
    setPendingCount(getPendingCount())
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
                ? `${pendingCount} registro(s) aguardando sincronizar (offline ou banco pausado)`
                : 'Sincronizado com o Supabase'}
          </p>
        ) : (
          <p className="sync-status">Supabase não configurado — salvando só neste navegador</p>
        )}
      </header>

      <main>
        <RecordForm records={records} onRecordAdded={handleRecordAdded} />

        <div className="ranking-tabs">
          <button
            type="button"
            className={rankingView === 'track' ? 'active' : ''}
            onClick={() => setRankingView('track')}
          >
            Por pista
          </button>
          <button
            type="button"
            className={rankingView === 'class' ? 'active' : ''}
            onClick={() => setRankingView('class')}
          >
            Por classe
          </button>
        </div>

        {rankingView === 'track' ? (
          <RankingTable records={records} />
        ) : (
          <ClassRankingTable records={records} />
        )}
      </main>
    </div>
  )
}

export default App

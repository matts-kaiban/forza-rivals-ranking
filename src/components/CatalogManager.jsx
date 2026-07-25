import { useState } from 'react'
import CarForm from './CarForm.jsx'
import TrackForm from './TrackForm.jsx'

export default function CatalogManager({ cars, tracks, onCarAdded, onTrackAdded }) {
  const [tab, setTab] = useState('cars')

  const sortedCars = [...cars].sort(
    (a, b) => a.manufacturer.localeCompare(b.manufacturer) || a.model.localeCompare(b.model)
  )
  const sortedTracks = [...tracks].sort((a, b) => a.name.localeCompare(b.name))

  return (
    <section className="ranking catalog-manager">
      <h2>Catálogo</h2>

      <div className="ranking-tabs">
        <button type="button" className={tab === 'cars' ? 'active' : ''} onClick={() => setTab('cars')}>
          Carros ({cars.length})
        </button>
        <button type="button" className={tab === 'tracks' ? 'active' : ''} onClick={() => setTab('tracks')}>
          Pistas ({tracks.length})
        </button>
      </div>

      {tab === 'cars' ? (
        <>
          <CarForm cars={cars} onAdd={onCarAdded} />
          <ul className="catalog-list">
            {sortedCars.map((car) => (
              <li key={car.id}>
                {car.manufacturer} {car.model}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <TrackForm tracks={tracks} onAdd={onTrackAdded} />
          <ul className="catalog-list">
            {sortedTracks.map((track) => (
              <li key={track.id}>
                {track.name} ({track.eventType})
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

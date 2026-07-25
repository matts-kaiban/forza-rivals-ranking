import { TRACKS } from '../data/tracks.js'
import { createSyncedCollection } from './createSyncedCollection.js'

function toRow(track) {
  return { id: track.id, name: track.name, event_type: track.eventType }
}

function fromRow(row) {
  return { id: row.id, name: row.name, eventType: row.event_type }
}

export const tracksStore = createSyncedCollection({
  table: 'tracks',
  storageKey: 'forza-rivals-tracks',
  seedData: TRACKS,
  toRow,
  fromRow,
})

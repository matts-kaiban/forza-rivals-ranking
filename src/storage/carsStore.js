import { CARS } from '../data/cars.js'
import { createSyncedCollection } from './createSyncedCollection.js'

function toRow(car) {
  return { id: car.id, manufacturer: car.manufacturer, model: car.model }
}

function fromRow(row) {
  return { id: row.id, manufacturer: row.manufacturer, model: row.model }
}

export const carsStore = createSyncedCollection({
  table: 'cars',
  storageKey: 'forza-rivals-cars',
  seedData: CARS,
  toRow,
  fromRow,
})

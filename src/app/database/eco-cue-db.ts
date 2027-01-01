import { DBSchema, IDBPDatabase, openDB } from 'idb';
import { Show } from '../shows/show.model';

interface EcoCueSchema extends DBSchema {
  shows: { key: string; value: Show };
}

let database: Promise<IDBPDatabase<EcoCueSchema>> | undefined;

export function getDb(): Promise<IDBPDatabase<EcoCueSchema>> {
  database ??= openDB<EcoCueSchema>('eco-cue', 1, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) {
        db.createObjectStore('shows', { keyPath: 'id' });
      }
    },
  });
  return database;
}

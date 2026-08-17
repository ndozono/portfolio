/**
 * Tiny promise-based IndexedDB key/value store. No dependency (idb-keyval is
 * lovely but this is ~40 lines and lets me demonstrate the raw API in the
 * Offline/Resilience story). Used to persist Playground drafts and state that
 * is too large / structured to belong in localStorage.
 *
 * Falls back gracefully: if IndexedDB is unavailable, every method resolves to
 * a no-op so callers never need to branch.
 */
const DB_NAME = 'portfolio'
const STORE = 'kv'
const VERSION = 1

let dbPromise: Promise<IDBDatabase | null> | null = null

function openDB(): Promise<IDBDatabase | null> {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') return resolve(null)
    const req = indexedDB.open(DB_NAME, VERSION)
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE)
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => resolve(null)
  })
  return dbPromise
}

function tx<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest): Promise<T | undefined> {
  return openDB().then(
    (db) =>
      new Promise<T | undefined>((resolve) => {
        if (!db) return resolve(undefined)
        const store = db.transaction(STORE, mode).objectStore(STORE)
        const req = run(store)
        req.onsuccess = () => resolve(req.result as T)
        req.onerror = () => resolve(undefined)
      }),
  )
}

export function idbGet<T>(key: string): Promise<T | undefined> {
  return tx<T>('readonly', (s) => s.get(key))
}

export function idbSet<T>(key: string, value: T): Promise<unknown> {
  return tx('readwrite', (s) => s.put(value, key))
}

export function idbDelete(key: string): Promise<unknown> {
  return tx('readwrite', (s) => s.delete(key))
}

export async function idbAvailable(): Promise<boolean> {
  return (await openDB()) !== null
}

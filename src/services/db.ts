import { openDB, IDBPDatabase } from 'idb';

const DB_NAME = 'AGROBIZ_DB';
const DB_VERSION = 3;

export const initDB = async (): Promise<IDBPDatabase> => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('farmers')) {
        db.createObjectStore('farmers', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('inventory')) {
        db.createObjectStore('inventory', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('sales')) {
        db.createObjectStore('sales', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('expenses')) {
        db.createObjectStore('expenses', { keyPath: 'id' });
      }
    },
  });
};

export const dbService = {
  async getAll(storeName: string) {
    const db = await initDB();
    return db.getAll(storeName);
  },
  async put(storeName: string, item: any) {
    const db = await initDB();
    return db.put(storeName, item);
  },
  async delete(storeName: string, id: string) {
    const db = await initDB();
    return db.delete(storeName, id);
  },
};

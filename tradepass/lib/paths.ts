// Single source of truth for where the app writes files.
// On Vercel the filesystem is read-only except /tmp, so all writable data lives there.
import path from 'path';

export const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'tradepass')
  : path.join(process.cwd(), 'data');

export const DB_PATH = path.join(DATA_DIR, 'db.json');
export const VIDEOS_DIR = path.join(DATA_DIR, 'videos');

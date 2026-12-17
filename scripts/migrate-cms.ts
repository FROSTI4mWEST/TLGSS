import dotenv from 'dotenv';
import { readFile } from 'node:fs/promises';
import { Pool } from 'pg';

dotenv.config({ path: ['.env.local', '.env'] });

const connectionString = process.env.DATABASE_URL_UNPOOLED;
if (!connectionString) {
  throw new Error('DATABASE_URL_UNPOOLED is required to run CMS migrations.');
}

const migration = await readFile(new URL('../migrations/0001_cms.sql', import.meta.url), 'utf8');
const pool = new Pool({ connectionString, max: 1 });

try {
  await pool.query(migration);
  console.info('CMS database migration applied.');
} finally {
  await pool.end();
}

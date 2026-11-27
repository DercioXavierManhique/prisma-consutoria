import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

declare global {
  var _prismaPgPool: Pool | undefined;
}

const pool =
  global._prismaPgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    max: 10,
  });

if (process.env.NODE_ENV !== 'production') {
  global._prismaPgPool = pool;
}

export const db = drizzle(pool, { schema });

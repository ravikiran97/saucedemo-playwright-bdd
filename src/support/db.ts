import { Pool, PoolConfig, QueryResult } from 'pg';

export interface DbConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  ssl: boolean;
}

const defaultConfig: DbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER || 'user',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'postgres',
  ssl: (process.env.DB_SSL || 'false').toLowerCase() === 'true'
};

let pool: Pool | null = null;

function buildPool(config?: Partial<DbConfig>): Pool {
  const merged: DbConfig = { ...defaultConfig, ...(config || {}) };
  const poolConfig: PoolConfig = {
    host: merged.host,
    port: merged.port,
    user: merged.user,
    password: merged.password,
    database: merged.database,
    ssl: merged.ssl
  };
  const p = new Pool(poolConfig);
  p.on('error', (err) => {
    console.error('DB pool error:', err);
  });
  return p;
}

export function getPool(config?: Partial<DbConfig>): Pool {
  if (!pool) {
    pool = buildPool(config);
  }
  return pool;
}

export async function execute<T = any>(
  text: string,
  params: unknown[] = [],
  config?: Partial<DbConfig>
): Promise<QueryResult<T>> {
  const p = getPool(config);
  const client = await p.connect();
  try {
    return await client.query<T>(text, params);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`DB query failed: ${message}`);
  } finally {
    client.release();
  }
}

export async function closePool() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

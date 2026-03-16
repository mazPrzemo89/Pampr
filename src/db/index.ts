import pg from "pg";

const { Pool, types } = pg;

types.setTypeParser(types.builtins.NUMERIC, (value: string) => Number(value));

const pool = new Pool({
  host: "localhost",
  port: 5432,
  database: "postgres",
  password: "yourpassword",
  user: "postgres",
});

export function getDb() {
  return pool;
}

// Helper – execute query and return rows
export async function query<T>(
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  const res = await pool.query(sql, params);
  return res.rows as T[];
}

export async function exec(sql: string): Promise<void> {
  await pool.query(sql);
}

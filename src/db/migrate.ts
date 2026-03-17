import { readFileSync, readdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { exec, query } from "@/db/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

async function ensureMigrationsTable() {
  const sql = `
    CREATE TABLE IF NOT EXISTS migrations (
      name TEXT PRIMARY KEY,
      query TEXT NOT NULL
    );
  `;
  await exec(sql);
}

async function getMigrationFiles() {
  const migrationsDir = join(__dirname, "migrations");
  const files = readdirSync(migrationsDir)
    .filter((file) => file.endsWith(".sql"))
    .sort(); // Sort by name, assuming names like 001_, 002_, etc.
  return files.map((file) => ({
    name: file,
    path: join(migrationsDir, file),
  }));
}

async function migrate() {
  await ensureMigrationsTable();

  const migrationFiles = await getMigrationFiles();

  for (const { name, path } of migrationFiles) {
    const fileQuery = readFileSync(path, "utf-8").trim();

    // Check if migration already exists
    const existing = await query<{ query: string }>(
      "SELECT query FROM migrations WHERE name = $1",
      [name],
    );

    if (existing.length > 0) {
      const storedQuery = existing[0].query.trim();
      if (storedQuery !== fileQuery) {
        throw new Error(
          `Migration ${name} has been modified. Stored query does not match file content.`,
        );
      }
      console.log(`Skipping ${name} (already applied)`);
      continue;
    }

    // Apply the migration
    console.log(`Applying ${name}...`);
    await exec(fileQuery);

    // Record the migration
    await query("INSERT INTO migrations (name, query) VALUES ($1, $2)", [
      name,
      fileQuery,
    ]);

    console.log(`Applied ${name}`);
  }

  console.log("Migration complete.");
  process.exit(0);
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});

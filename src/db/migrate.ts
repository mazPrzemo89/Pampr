import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { exec } from "@/db/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const schemaFiles = ["funds.sql", "investors.sql", "investments.sql"];

async function migrate() {
  for (const file of schemaFiles) {
    const sql = readFileSync(join(__dirname, "schema", file), "utf-8");
    await exec(sql);
    console.log(`Applied ${file}`);
  }
  console.log("Migration complete.");
  process.exit(0);
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});

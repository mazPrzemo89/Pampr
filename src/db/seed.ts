import { query } from "@/db/index.js";

async function seed() {
  // Funds
  await query(
    `INSERT INTO funds (id, name, vintage_year, target_size_usd, status, created_at)
     VALUES
       ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (id) DO NOTHING`,
    [
      "019ce8c4-8e0c-7b36-877d-d746120bcf12",
      "Titanbay Growth Fund III",
      2025,
      10000000.11,
      "Closed",
      "2026-03-13T19:55:21.480Z",
    ],
  );

  // Investors
  await query(
    `INSERT INTO investors (id, name, investor_type, email, created_at)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (id) DO NOTHING`,
    [
      "07a1960e-f99b-48fa-aaa0-f41e83740ed8",
      "CalPERS",
      "Institution",
      "privateequity@calpers.ca.gov",
      "2026-03-13T20:27:40.477Z",
    ],
  );

  // Investments
  await query(
    `INSERT INTO investments (id, investor_id, fund_id, amount_usd, investment_date)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (id) DO NOTHING`,
    [
      "aa975c48-7e6f-4c35-80b1-2769a27ad3a1",
      "07a1960e-f99b-48fa-aaa0-f41e83740ed8",
      "019ce8c4-8e0c-7b36-877d-d746120bcf12",
      75000000,
      "2024-09-23",
    ],
  );

  console.log("Seed complete.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

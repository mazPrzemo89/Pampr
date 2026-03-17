import { query } from "@/db/index.js";

async function seed() {
  // Business
  await query(
    `INSERT INTO business (id, name, email, phone, address)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (id) DO NOTHING`,
    [
      "a1b2c3d4-1111-2222-3333-444455556666",
      "Wellness Studio",
      "hello@wellness.example",
      "+1234567890",
      "123 Main St, Springfield",
    ],
  );

  // Admin
  await query(
    `INSERT INTO admins (id, name, email, business_id)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (id) DO NOTHING`,
    [
      "11111111-2222-3333-4444-555555555555",
      "Admin User",
      "admin@wellness.example",
      "a1b2c3d4-1111-2222-3333-444455556666",
    ],
  );

  // User
  await query(
    `INSERT INTO users (id, name, email, phone)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (id) DO NOTHING`,
    [
      "99999999-8888-7777-6666-555555555555",
      "Jane Doe",
      "jane.doe@example.com",
      "+10000000000",
    ],
  );

  // Staff
  await query(
    `INSERT INTO staff (id, name, email, phone, business_id)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (id) DO NOTHING`,
    [
      "22222222-3333-4444-5555-666666666666",
      "Staff Member",
      "staff@wellness.example",
      "+19876543210",
      "a1b2c3d4-1111-2222-3333-444455556666",
    ],
  );

  // Treatment category
  await query(
    `INSERT INTO treatment_category (id, name, business_id)
     VALUES ($1, $2, $3)
     ON CONFLICT (id) DO NOTHING`,
    [
      "33333333-4444-5555-6666-777777777777",
      "Massage",
      "a1b2c3d4-1111-2222-3333-444455556666",
    ],
  );

  // Treatment
  await query(
    `INSERT INTO treatment (id, type, business_id, price, duration, category_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (id) DO NOTHING`,
    [
      "44444444-5555-6666-7777-888888888888",
      "Deep Tissue",
      "a1b2c3d4-1111-2222-3333-444455556666",
      120.0,
      60,
      "33333333-4444-5555-6666-777777777777",
    ],
  );

  // Booking
  await query(
    `INSERT INTO booking (id, user_id, business_id, staff_id, treatment_type, date, time, cancelled)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     ON CONFLICT (id) DO NOTHING`,
    [
      "55555555-6666-7777-8888-999999999999",
      "99999999-8888-7777-6666-555555555555",
      "a1b2c3d4-1111-2222-3333-444455556666",
      "22222222-3333-4444-5555-666666666666",
      "Deep Tissue",
      "2026-04-01",
      "10:00:00",
      false,
    ],
  );

  console.log("Seed complete.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

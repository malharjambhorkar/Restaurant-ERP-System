const bcrypt = require("bcryptjs");
const { query } = require("../config/db");
const tableCatalog = require("../constants/tableCatalog");

async function seedDatabase() {
  const [{ count: usersCount }] = await query("SELECT COUNT(*) AS count FROM users");

  if (!usersCount) {
    const password = await bcrypt.hash("Password@123", 10);
    await query(
      `INSERT INTO users (name, email, password, role) VALUES
      (?, ?, ?, ?),
      (?, ?, ?, ?),
      (?, ?, ?, ?)`,
      [
        "Admin Manager", "admin@rooftop.local", password, "admin",
        "Reception Desk", "reception@rooftop.local", password, "receptionist",
        "Kitchen Staff", "staff@rooftop.local", password, "staff",
      ]
    );
  }

  const [{ count: tablesCount }] = await query("SELECT COUNT(*) AS count FROM tables");
  if (!tablesCount) {
    for (const table of tableCatalog) {
      await query(
        "INSERT INTO tables (table_number, seats, zone, status) VALUES (?, ?, ?, ?)",
        [table.tableNumber, table.seats, table.zone, table.status]
      );
    }
  }

  const [{ count: reservationsCount }] = await query("SELECT COUNT(*) AS count FROM reservations");
  const [admin] = await query("SELECT id FROM users WHERE role = 'admin' LIMIT 1");
  if (!reservationsCount && admin) {
    const today = new Date().toISOString().slice(0, 10);
    await query(
      `INSERT INTO reservations
      (customer_name, phone, table_number, guests, date, time, occasion, notes, status, created_by)
      VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        "Priya Sharma", "+91 9876543210", 5, 4, today, "19:30:00", "Anniversary", "Window seating if possible", "confirmed", admin.id,
        "Arjun Patel", "+91 9123456780", 3, 2, today, "20:15:00", "Business Dinner", "Need quiet corner", "pending", admin.id,
      ]
    );
  }

  const [{ count: ordersCount }] = await query("SELECT COUNT(*) AS count FROM orders");
  const [reservation] = await query("SELECT id, table_number FROM reservations ORDER BY id ASC LIMIT 1");
  if (!ordersCount && admin && reservation) {
    await query(
      `INSERT INTO orders
      (table_id, reservation_id, items, subtotal, gst_amount, total_amount, status, notes, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        reservation.table_number,
        reservation.id,
        JSON.stringify([
      { code: "APP-101", name: "Truffle Burrata", quantity: 1, price: 425 },
      { code: "ENT-401", name: "Butter Chicken Royale", quantity: 2, price: 510 },
      { code: "DES-501", name: "Chocolate Lava Cake", quantity: 1, price: 260 },
        ]),
        1705,
        85.25,
        1790.25,
        "in-progress",
        "Serve dessert after mains",
        admin.id,
      ]
    );
  }
}

module.exports = { seedDatabase };

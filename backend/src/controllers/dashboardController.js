const { query } = require("../config/db");
const { serializeOrder, serializeReservation, serializeTable } = require("../services/serializers");

async function getDashboard(req, res, next) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const [orders, reservations, tables] = await Promise.all([
      query(
        `SELECT o.*, u.name AS created_by_name, u.role AS created_by_role,
                r.customer_name AS reservation_customer_name, r.date AS reservation_date, r.time AS reservation_time
         FROM orders o
         JOIN users u ON u.id = o.created_by
         LEFT JOIN reservations r ON r.id = o.reservation_id
         ORDER BY o.created_at DESC
         LIMIT 5`
      ),
      query(
        `SELECT r.*, u.name AS created_by_name, u.role AS created_by_role
         FROM reservations r
         JOIN users u ON u.id = r.created_by
         WHERE r.date = ?
         ORDER BY r.time ASC
         LIMIT 5`,
        [today]
      ),
      query("SELECT * FROM tables ORDER BY table_number ASC"),
    ]);

    const [orderStats] = await query(
      `SELECT
         COALESCE(SUM(total_amount), 0) AS revenue,
         SUM(CASE WHEN status IN ('pending', 'in-progress') THEN 1 ELSE 0 END) AS activeOrders
       FROM orders
       WHERE DATE(created_at) = ?`,
      [today]
    );

    const occupiedTables = tables.filter((table) => table.status === "occupied").length;
    const availableTables = tables.filter((table) => table.status === "available").length;

    res.json({
      metrics: {
        totalReservationsToday: reservations.length,
        activeOrders: Number(orderStats?.activeOrders || 0),
        revenueToday: Number(orderStats?.revenue || 0),
        occupiedTables,
        availableTables,
      },
      reservations: reservations.map(serializeReservation),
      recentOrders: orders.map(serializeOrder),
      tables: tables.map(serializeTable),
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getDashboard };

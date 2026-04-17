const { query } = require("../config/db");
const { serializeOrder } = require("../services/serializers");

function calculateTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const gstAmount = Number((subtotal * 0.05).toFixed(2));
  return {
    subtotal,
    gstAmount,
    totalAmount: Number((subtotal + gstAmount).toFixed(2)),
  };
}

async function getOrders(req, res, next) {
  try {
    const orders = await query(
      `SELECT o.*, u.name AS created_by_name, u.role AS created_by_role,
              r.customer_name AS reservation_customer_name, r.date AS reservation_date, r.time AS reservation_time
       FROM orders o
       JOIN users u ON u.id = o.created_by
       LEFT JOIN reservations r ON r.id = o.reservation_id
       ORDER BY o.created_at DESC`
    );

    res.json(orders.map(serializeOrder));
  } catch (error) {
    next(error);
  }
}

async function createOrder(req, res, next) {
  try {
    const totals = calculateTotals(req.body.items || []);
    const result = await query(
      `INSERT INTO orders
       (table_id, reservation_id, items, subtotal, gst_amount, total_amount, status, notes, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.body.tableId,
        req.body.reservation ? Number(req.body.reservation) : null,
        JSON.stringify(req.body.items || []),
        totals.subtotal,
        totals.gstAmount,
        totals.totalAmount,
        req.body.status || "pending",
        req.body.notes || "",
        Number(req.user.id),
      ]
    );
    const [order] = await query(
      `SELECT o.*, u.name AS created_by_name, u.role AS created_by_role,
              r.customer_name AS reservation_customer_name, r.date AS reservation_date, r.time AS reservation_time
       FROM orders o
       JOIN users u ON u.id = o.created_by
       LEFT JOIN reservations r ON r.id = o.reservation_id
       WHERE o.id = ?`,
      [result.insertId]
    );

    await query("UPDATE tables SET status = 'occupied' WHERE table_number = ?", [req.body.tableId]);
    req.app.get("io").emit("order:changed");
    res.status(201).json(serializeOrder(order));
  } catch (error) {
    next(error);
  }
}

async function updateOrder(req, res, next) {
  try {
    const [existing] = await query("SELECT * FROM orders WHERE id = ?", [req.params.id]);

    if (!existing) {
      return res.status(404).json({ message: "Order not found." });
    }

    const items = req.body.items || JSON.parse(existing.items);
    const totals = calculateTotals(items);
    const payload = {
      tableId: req.body.tableId ?? existing.table_id,
      reservationId:
        req.body.reservation === undefined
          ? existing.reservation_id
          : req.body.reservation
            ? Number(req.body.reservation)
            : null,
      items,
      subtotal: req.body.items ? totals.subtotal : Number(existing.subtotal),
      gstAmount: req.body.items ? totals.gstAmount : Number(existing.gst_amount),
      totalAmount: req.body.items ? totals.totalAmount : Number(existing.total_amount),
      status: req.body.status ?? existing.status,
      notes: req.body.notes ?? existing.notes,
    };

    await query(
      `UPDATE orders
       SET table_id = ?, reservation_id = ?, items = ?, subtotal = ?, gst_amount = ?, total_amount = ?, status = ?, notes = ?
       WHERE id = ?`,
      [
        payload.tableId,
        payload.reservationId,
        JSON.stringify(payload.items),
        payload.subtotal,
        payload.gstAmount,
        payload.totalAmount,
        payload.status,
        payload.notes,
        req.params.id,
      ]
    );

    const [order] = await query(
      `SELECT o.*, u.name AS created_by_name, u.role AS created_by_role,
              r.customer_name AS reservation_customer_name, r.date AS reservation_date, r.time AS reservation_time
       FROM orders o
       JOIN users u ON u.id = o.created_by
       LEFT JOIN reservations r ON r.id = o.reservation_id
       WHERE o.id = ?`,
      [req.params.id]
    );

    if (order.status === "completed" || order.status === "cancelled") {
      await query("UPDATE tables SET status = 'available' WHERE table_number = ?", [order.table_id]);
    }

    req.app.get("io").emit("order:changed");
    res.json(serializeOrder(order));
  } catch (error) {
    next(error);
  }
}

async function deleteOrder(req, res, next) {
  try {
    const [order] = await query("SELECT * FROM orders WHERE id = ?", [req.params.id]);
    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    await query("DELETE FROM orders WHERE id = ?", [req.params.id]);
    await query("UPDATE tables SET status = 'available' WHERE table_number = ?", [order.table_id]);
    req.app.get("io").emit("order:changed");
    res.json({ message: "Order deleted." });
  } catch (error) {
    next(error);
  }
}

module.exports = { getOrders, createOrder, updateOrder, deleteOrder };

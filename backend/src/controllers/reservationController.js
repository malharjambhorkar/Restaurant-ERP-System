const { query } = require("../config/db");
const { serializeReservation } = require("../services/serializers");

async function getReservations(req, res, next) {
  try {
    const reservations = await query(
      `SELECT r.*, u.name AS created_by_name, u.role AS created_by_role
       FROM reservations r
       JOIN users u ON u.id = r.created_by
       ORDER BY r.date ASC, r.time ASC`
    );
    res.json(reservations.map(serializeReservation));
  } catch (error) {
    next(error);
  }
}

async function createReservation(req, res, next) {
  try {
    const result = await query(
      `INSERT INTO reservations
      (customer_name, phone, table_number, guests, date, time, occasion, notes, status, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.body.customerName,
        req.body.phone,
        req.body.tableNumber,
        req.body.guests,
        req.body.date,
        req.body.time.length === 5 ? `${req.body.time}:00` : req.body.time,
        req.body.occasion || "Dining",
        req.body.notes || "",
        req.body.status || "confirmed",
        Number(req.user.id),
      ]
    );
    const [reservation] = await query(
      `SELECT r.*, u.name AS created_by_name, u.role AS created_by_role
       FROM reservations r
       JOIN users u ON u.id = r.created_by
       WHERE r.id = ?`,
      [result.insertId]
    );

    await query("UPDATE tables SET status = 'reserved' WHERE table_number = ?", [req.body.tableNumber]);
    req.app.get("io").emit("reservation:changed");
    res.status(201).json(serializeReservation(reservation));
  } catch (error) {
    next(error);
  }
}

async function updateReservation(req, res, next) {
  try {
    const [existing] = await query("SELECT * FROM reservations WHERE id = ?", [req.params.id]);

    if (!existing) {
      return res.status(404).json({ message: "Reservation not found." });
    }

    const payload = {
      customerName: req.body.customerName ?? existing.customer_name,
      phone: req.body.phone ?? existing.phone,
      tableNumber: req.body.tableNumber ?? existing.table_number,
      guests: req.body.guests ?? existing.guests,
      date: req.body.date ?? (existing.date instanceof Date ? existing.date.toISOString().slice(0, 10) : existing.date),
      time: req.body.time
        ? req.body.time.length === 5 ? `${req.body.time}:00` : req.body.time
        : existing.time,
      occasion: req.body.occasion ?? existing.occasion,
      notes: req.body.notes ?? existing.notes,
      status: req.body.status ?? existing.status,
    };

    await query(
      `UPDATE reservations
       SET customer_name = ?, phone = ?, table_number = ?, guests = ?, date = ?, time = ?, occasion = ?, notes = ?, status = ?
       WHERE id = ?`,
      [
        payload.customerName,
        payload.phone,
        payload.tableNumber,
        payload.guests,
        payload.date,
        payload.time,
        payload.occasion,
        payload.notes,
        payload.status,
        req.params.id,
      ]
    );

    const [reservation] = await query(
      `SELECT r.*, u.name AS created_by_name, u.role AS created_by_role
       FROM reservations r
       JOIN users u ON u.id = r.created_by
       WHERE r.id = ?`,
      [req.params.id]
    );

    req.app.get("io").emit("reservation:changed");
    res.json(serializeReservation(reservation));
  } catch (error) {
    next(error);
  }
}

async function deleteReservation(req, res, next) {
  try {
    const [reservation] = await query("SELECT * FROM reservations WHERE id = ?", [req.params.id]);
    if (!reservation) {
      return res.status(404).json({ message: "Reservation not found." });
    }

    await query("DELETE FROM reservations WHERE id = ?", [req.params.id]);
    await query("UPDATE tables SET status = 'available' WHERE table_number = ?", [reservation.table_number]);
    req.app.get("io").emit("reservation:changed");
    res.json({ message: "Reservation deleted." });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getReservations,
  createReservation,
  updateReservation,
  deleteReservation,
};

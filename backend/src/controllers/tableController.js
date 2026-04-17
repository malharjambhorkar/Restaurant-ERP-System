const { query } = require("../config/db");
const { serializeTable } = require("../services/serializers");

async function getTables(req, res, next) {
  try {
    const tables = await query("SELECT * FROM tables ORDER BY table_number ASC");
    res.json(tables.map(serializeTable));
  } catch (error) {
    next(error);
  }
}

async function createTable(req, res, next) {
  try {
    const result = await query(
      "INSERT INTO tables (table_number, seats, zone, status) VALUES (?, ?, ?, ?)",
      [req.body.tableNumber, req.body.seats, req.body.zone, req.body.status || "available"]
    );
    const [table] = await query("SELECT * FROM tables WHERE id = ?", [result.insertId]);
    req.app.get("io").emit("table:changed");
    res.status(201).json(serializeTable(table));
  } catch (error) {
    next(error);
  }
}

async function updateTable(req, res, next) {
  try {
    const [existing] = await query("SELECT * FROM tables WHERE id = ?", [req.params.id]);

    if (!existing) {
      return res.status(404).json({ message: "Table not found." });
    }

    await query(
      "UPDATE tables SET table_number = ?, seats = ?, zone = ?, status = ? WHERE id = ?",
      [
        req.body.tableNumber ?? existing.table_number,
        req.body.seats ?? existing.seats,
        req.body.zone ?? existing.zone,
        req.body.status ?? existing.status,
        req.params.id,
      ]
    );
    const [table] = await query("SELECT * FROM tables WHERE id = ?", [req.params.id]);
    req.app.get("io").emit("table:changed");
    res.json(serializeTable(table));
  } catch (error) {
    next(error);
  }
}

module.exports = { getTables, createTable, updateTable };

function baseTimestamps(row) {
  return {
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function serializeUser(row) {
  if (!row) return null;
  return {
    _id: String(row.id),
    id: String(row.id),
    name: row.name,
    email: row.email,
    role: row.role,
    ...baseTimestamps(row),
  };
}

function serializeTable(row) {
  if (!row) return null;
  return {
    _id: String(row.id),
    id: String(row.id),
    tableNumber: row.table_number,
    seats: row.seats,
    zone: row.zone,
    status: row.status,
    ...baseTimestamps(row),
  };
}

function serializeReservation(row) {
  if (!row) return null;
  return {
    _id: String(row.id),
    id: String(row.id),
    customerName: row.customer_name,
    phone: row.phone,
    tableNumber: row.table_number,
    guests: row.guests,
    date: row.date instanceof Date ? row.date.toISOString().slice(0, 10) : row.date,
    time: typeof row.time === "string" ? row.time.slice(0, 5) : row.time,
    occasion: row.occasion,
    notes: row.notes || "",
    status: row.status,
    createdBy: row.created_by_name
      ? {
          _id: String(row.created_by),
          id: String(row.created_by),
          name: row.created_by_name,
          role: row.created_by_role,
        }
      : String(row.created_by),
    ...baseTimestamps(row),
  };
}

function serializeOrder(row) {
  if (!row) return null;
  const items = typeof row.items === "string" ? JSON.parse(row.items) : row.items;
  return {
    _id: String(row.id),
    id: String(row.id),
    tableId: row.table_id,
    reservation: row.reservation_id
      ? row.reservation_customer_name
        ? {
            _id: String(row.reservation_id),
            id: String(row.reservation_id),
            customerName: row.reservation_customer_name,
            date: row.reservation_date instanceof Date ? row.reservation_date.toISOString().slice(0, 10) : row.reservation_date,
            time: typeof row.reservation_time === "string" ? row.reservation_time.slice(0, 5) : row.reservation_time,
          }
        : String(row.reservation_id)
      : null,
    items,
    subtotal: Number(row.subtotal),
    gstAmount: Number(row.gst_amount),
    totalAmount: Number(row.total_amount),
    status: row.status,
    notes: row.notes || "",
    createdBy: row.created_by_name
      ? {
          _id: String(row.created_by),
          id: String(row.created_by),
          name: row.created_by_name,
          role: row.created_by_role,
        }
      : String(row.created_by),
    ...baseTimestamps(row),
  };
}

module.exports = {
  serializeUser,
  serializeTable,
  serializeReservation,
  serializeOrder,
};

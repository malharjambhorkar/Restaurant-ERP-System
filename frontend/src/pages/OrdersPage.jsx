import { useEffect, useMemo, useState } from "react";
import SectionCard from "../components/SectionCard";
import { api } from "../services/api";
import { currency } from "../utils/formatters";
import { useAuth } from "../hooks/useAuth";

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [menu, setMenu] = useState([]);
  const [selectedReservation, setSelectedReservation] = useState("");
  const [cart, setCart] = useState([]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const [ordersResponse, reservationsResponse, menuResponse] = await Promise.all([
      api.get("/orders"),
      api.get("/reservations").catch(() => ({ data: [] })),
      api.get("/meta/menu"),
    ]);

    setOrders(ordersResponse.data);
    setReservations(reservationsResponse.data);
    setMenu(menuResponse.data);
  }

  const selectedReservationRecord = useMemo(
    () => reservations.find((item) => item._id === selectedReservation),
    [reservations, selectedReservation]
  );

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Number((subtotal * 0.05).toFixed(2));
  const total = subtotal + gst;

  function addItem(menuItem) {
    setCart((current) => {
      const existing = current.find((item) => item.code === menuItem.code);
      if (existing) {
        return current.map((item) =>
          item.code === menuItem.code ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...menuItem, quantity: 1 }];
    });
  }

  async function placeOrder() {
    if (!selectedReservationRecord || !cart.length) return;

    await api.post("/orders", {
      tableId: selectedReservationRecord.tableNumber,
      reservation: selectedReservationRecord._id,
      items: cart.map((item) => ({
        code: item.code,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      notes,
    });

    setCart([]);
    setNotes("");
    loadData();
  }

  async function markCompleted(orderId) {
    await api.put(`/orders/${orderId}`, { status: "completed" });
    loadData();
  }

  if (!["admin", "staff"].includes(user?.role)) {
    return <div className="rounded-3xl border border-[#eadfd6] bg-white/85 p-6 text-[#6d584a]">Kitchen order controls are limited to staff roles.</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <SectionCard title="Order composer" subtitle="Select a reservation and fire items to the kitchen.">
          <div className="grid gap-4">
            <select className="input-light" value={selectedReservation} onChange={(e) => setSelectedReservation(e.target.value)}>
              <option value="">Choose reservation</option>
              {reservations.map((reservation) => (
                <option key={reservation._id} value={reservation._id}>
                  {reservation.customerName} - Table {reservation.tableNumber}
                </option>
              ))}
            </select>

            <div className="grid gap-4 md:grid-cols-2">
              {menu.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => addItem(item)}
                  className="rounded-3xl border border-[#efe4db] bg-white/85 p-5 text-left transition hover:border-[#e2c8b2] hover:bg-[#fff9f4]"
                >
                  <p className="text-xs uppercase tracking-[0.28em] text-[#b48b73]">{item.category}</p>
                  <p className="mt-2 text-xl font-semibold text-[#5e4337]">{item.name}</p>
                  <p className="mt-2 text-sm text-[#7b6558]">{item.description}</p>
                  <p className="mt-4 text-sm font-bold text-[#b8873f]">{currency(item.price)}</p>
                </button>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Open orders" subtitle="Track live kitchen load and complete service tickets.">
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="rounded-3xl border border-[#efe4db] bg-white/85 p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-[#5e4337]">Table {order.tableId}</p>
                    <p className="text-sm text-[#7b6558]">
                      {order.items.map((item) => `${item.name} x${item.quantity}`).join(", ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm uppercase tracking-[0.28em] text-[#b48b73]">{order.status}</p>
                    <p className="mt-2 font-semibold text-[#b8873f]">{currency(order.totalAmount)}</p>
                    {order.status !== "completed" ? (
                      <button type="button" onClick={() => markCompleted(order._id)} className="mt-3 rounded-xl bg-[#5e4337] px-3 py-2 text-xs font-bold text-white">
                        Mark completed
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Kitchen cart" subtitle="Instant bill preview with GST.">
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.code} className="flex items-center justify-between rounded-2xl border border-[#efe4db] bg-white/85 px-4 py-3">
              <div>
                <p className="font-semibold text-[#5e4337]">{item.name}</p>
                <p className="text-sm text-[#b48b73]">
                  {item.quantity} x {currency(item.price)}
                </p>
              </div>
              <p className="text-sm font-bold text-[#b8873f]">{currency(item.quantity * item.price)}</p>
            </div>
          ))}
          {!cart.length ? <p className="text-sm text-[#7b6558]">Add menu items to build an order.</p> : null}
          <textarea className="input-light min-h-28" placeholder="Kitchen notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <div className="rounded-3xl border border-[#efe4db] bg-white/85 p-5">
            <div className="flex justify-between text-sm text-[#7b6558]"><span>Subtotal</span><span>{currency(subtotal)}</span></div>
            <div className="mt-2 flex justify-between text-sm text-[#7b6558]"><span>GST 5%</span><span>{currency(gst)}</span></div>
            <div className="mt-4 flex justify-between border-t border-[#efe4db] pt-4 font-display text-3xl text-[#5e4337]">
              <span>Total</span>
              <span>{currency(total)}</span>
            </div>
          </div>
          <button type="button" onClick={placeOrder} className="w-full rounded-2xl bg-[#d7b05d] px-4 py-3 text-sm font-bold text-[#4d372b]">
            Place order
          </button>
        </div>
      </SectionCard>
    </div>
  );
}

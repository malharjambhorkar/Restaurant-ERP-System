import { useEffect, useMemo, useState } from "react";
import SectionCard from "../components/SectionCard";
import { api } from "../services/api";
import { currency } from "../utils/formatters";
import { useAuth } from "../hooks/useAuth";

export default function BillingPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState("");

  useEffect(() => {
    api.get("/orders").then((response) => setOrders(response.data));
  }, []);

  const completedOrders = useMemo(
    () => orders.filter((order) => order.status === "completed" || order.status === "in-progress"),
    [orders]
  );

  const selectedOrder = completedOrders.find((order) => order._id === selectedOrderId) || completedOrders[0];

  if (!["admin", "staff"].includes(user?.role)) {
    return <div className="rounded-3xl border border-[#eadfd6] bg-white/85 p-6 text-[#6d584a]">Billing is available to admin and service staff.</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <SectionCard title="Bill queue" subtitle="Select served orders and review GST-ready totals.">
        <div className="space-y-4">
          {completedOrders.map((order) => (
            <button
              key={order._id}
              type="button"
              onClick={() => setSelectedOrderId(order._id)}
              className="block w-full rounded-3xl border border-[#efe4db] bg-white/85 p-5 text-left transition hover:border-[#e2c8b2] hover:bg-[#fff9f4]"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-[#5e4337]">Table {order.tableId}</p>
                  <p className="text-sm text-[#7b6558]">{order.items.length} items</p>
                </div>
                <p className="font-semibold text-[#b8873f]">{currency(order.totalAmount)}</p>
              </div>
            </button>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Invoice preview" subtitle="Academic-grade billing output with calculated GST.">
        {selectedOrder ? (
          <div className="rounded-[32px] border border-[#eadfd6] bg-gradient-to-br from-[#fffefb] to-[#faf2ea] p-8 text-[#5e4337]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#b48b73]">Tax Invoice</p>
            <h3 className="mt-3 font-display text-5xl">The Rooftop Project</h3>
            <div className="mt-8 grid gap-2 text-sm text-[#7b6558]">
              <p>Table: {selectedOrder.tableId}</p>
              <p>Status: {selectedOrder.status}</p>
             <p>
  Reservation ID:{" "}
  {typeof selectedOrder.reservation === "object"
    ? selectedOrder.reservation?._id || "Walk-in / direct order"
    : selectedOrder.reservation || "Walk-in / direct order"}
</p>
            </div>
            <div className="mt-8 space-y-3">
              {selectedOrder.items.map((item) => (
                <div key={item.code} className="flex items-center justify-between border-b border-[#eadfd6] pb-3">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-[#8d7669]">
                      {item.quantity} x {currency(item.price)}
                    </p>
                  </div>
                  <p className="font-semibold">{currency(item.quantity * item.price)}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 space-y-2 border-t border-[#eadfd6] pt-6 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{currency(selectedOrder.subtotal)}</span></div>
              <div className="flex justify-between"><span>GST 5%</span><span>{currency(selectedOrder.gstAmount)}</span></div>
              <div className="flex justify-between font-display text-3xl"><span>Grand Total</span><span>{currency(selectedOrder.totalAmount)}</span></div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#7b6558]">No completed orders available for billing yet.</p>
        )}
      </SectionCard>
    </div>
  );
}

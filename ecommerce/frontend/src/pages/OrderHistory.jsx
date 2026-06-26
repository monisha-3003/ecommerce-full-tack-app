import { useEffect, useState } from "react";
import api from "../api/axios";
import Spinner from "../components/Spinner";
import { formatPrice } from "../utils/imageUrl";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const { data } = await api.get("/orders");
        setOrders(data);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) return <Spinner />;

  return (
    <section className="container-pad py-10">
      <h1 className="text-4xl font-black">Order History</h1>
      <div className="mt-8 space-y-5">
        {orders.map((order) => (
          <article key={order.id} className="rounded-lg bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">Order #{order.id}</h2>
                <p className="text-sm text-stone-600">{new Date(order.created_at).toLocaleString()}</p>
              </div>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700">{order.status}</span>
            </div>
            <div className="mt-4 divide-y divide-stone-100">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between gap-4 py-3 text-sm">
                  <span>{item.title} x {item.quantity}</span>
                  <span className="font-semibold">{formatPrice(Number(item.price) * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end text-lg font-black">{formatPrice(order.total_price)}</div>
          </article>
        ))}
        {!orders.length && <p className="rounded-lg bg-white p-8 text-center text-stone-600">No orders yet.</p>}
      </div>
    </section>
  );
};

export default OrderHistory;

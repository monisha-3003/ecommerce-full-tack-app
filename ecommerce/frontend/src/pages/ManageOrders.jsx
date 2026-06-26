import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Spinner from "../components/Spinner";
import { formatPrice } from "../utils/imageUrl";

const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/orders");
      setOrders(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}`, { status });
    toast.success("Order status updated");
    loadOrders();
  };

  if (loading) return <Spinner />;

  return (
    <section className="container-pad py-10">
      <h1 className="text-4xl font-black">Manage Orders</h1>
      <div className="mt-8 space-y-5">
        {orders.map((order) => (
          <article key={order.id} className="rounded-lg bg-white p-5 shadow-sm">
            <div className="flex flex-wrap justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold">Order #{order.id}</h2>
                <p className="text-sm text-stone-600">{order.customer_name} - {order.customer_email}</p>
                <p className="text-sm text-stone-600">{new Date(order.created_at).toLocaleString()}</p>
              </div>
              <select className="field max-w-52" value={order.status} onChange={(event) => updateStatus(order.id, event.target.value)}>
                {statuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <div className="mt-4 divide-y divide-stone-100">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between gap-4 py-3 text-sm">
                  <span>{item.title} x {item.quantity}</span>
                  <span className="font-semibold">{formatPrice(Number(item.price) * item.quantity)}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-right text-lg font-black">{formatPrice(order.total_price)}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ManageOrders;

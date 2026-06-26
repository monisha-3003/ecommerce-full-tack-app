import { Link } from "react-router-dom";
import { Boxes, ClipboardList, Users } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import { formatPrice } from "../utils/imageUrl";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0, revenue: 0 });
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadStats = async () => {
      const [products, orders, users] = await Promise.all([api.get("/products"), api.get("/orders"), api.get("/users")]);
      const revenue = orders.data.reduce((sum, order) => sum + Number(order.total_price), 0);
      setStats({ products: products.data.length, orders: orders.data.length, users: users.data.length, revenue });
      setUsers(users.data);
    };

    loadStats();
  }, []);

  const cards = [
    { label: "Products", value: stats.products, icon: Boxes },
    { label: "Orders", value: stats.orders, icon: ClipboardList },
    { label: "Users", value: stats.users, icon: Users },
    { label: "Revenue", value: formatPrice(stats.revenue), icon: ClipboardList },
  ];

  return (
    <section className="container-pad py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Admin</p>
          <h1 className="text-4xl font-black">Dashboard</h1>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/products" className="btn-primary">Manage Products</Link>
          <Link to="/admin/orders" className="btn-secondary">Manage Orders</Link>
        </div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-lg bg-white p-5 shadow-sm">
            <card.icon className="text-brand-700" size={26} />
            <p className="mt-4 text-sm font-semibold text-stone-600">{card.label}</p>
            <p className="mt-1 text-3xl font-black">{card.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 overflow-x-auto rounded-lg bg-white shadow-sm">
        <div className="border-b border-stone-100 p-5">
          <h2 className="text-xl font-black">Users</h2>
        </div>
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="bg-stone-100 text-stone-700">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="p-4 font-semibold">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4 capitalize">{user.role}</td>
                <td className="p-4">{new Date(user.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminDashboard;

import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const AdminLogin = () => {
  const [form, setForm] = useState({ email: "admin@example.com", password: "password" });
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await login(form);
    const savedUser = JSON.parse(localStorage.getItem("user") || "null");

    if (success && savedUser?.role === "admin") {
      navigate("/admin");
      return;
    }

    if (success) {
      toast.error("This portal is only for admin accounts");
      navigate("/");
    }
  };

  return (
    <section className="container-pad grid min-h-[680px] items-center py-10">
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md rounded-lg bg-white p-6 shadow-soft">
        <div className="grid h-14 w-14 place-items-center rounded-md bg-brand-50 text-brand-700">
          <ShieldCheck size={28} />
        </div>
        <h1 className="mt-5 text-3xl font-black">Admin Portal</h1>
        <div className="mt-3 rounded-md bg-brand-50 p-3 text-sm text-brand-700">
          <p className="font-bold">Admin login details</p>
          <p>Email: admin@example.com</p>
          <p>Password: password</p>
        </div>
        <div className="mt-6 space-y-4">
          <div>
            <label className="label">Admin email</label>
            <input
              type="email"
              className="field"
              required
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              type="password"
              className="field"
              required
              minLength="6"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />
          </div>
        </div>
        <button type="submit" className="btn-primary mt-6 w-full" disabled={loading}>
          {loading ? "Opening portal..." : "Login to Admin Portal"}
        </button>
        <Link to="/login" className="mt-4 block text-center text-sm font-semibold text-brand-700">
          User login
        </Link>
      </form>
    </section>
  );
};

export default AdminLogin;

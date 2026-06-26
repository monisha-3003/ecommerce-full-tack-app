import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await login(form);
    if (success) navigate("/");
  };

  return (
    <section className="container-pad grid min-h-[680px] items-center py-10">
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md rounded-lg bg-white p-6 shadow-soft">
        <h1 className="text-3xl font-black">Login</h1>
        <p className="mt-2 text-sm text-stone-600">Demo user: user@example.com / password</p>
        <div className="mt-6 space-y-4">
          <div>
            <label className="label">Email</label>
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
          {loading ? "Signing in..." : "Login"}
        </button>
        <p className="mt-4 text-center text-sm text-stone-600">
          New here?{" "}
          <Link to="/register" className="font-semibold text-brand-700">
            Create an account
          </Link>
        </p>
        <Link to="/admin/login" className="mt-3 block text-center text-sm font-semibold text-brand-700">
          Admin Portal: admin@example.com / password
        </Link>
      </form>
    </section>
  );
};

export default Login;

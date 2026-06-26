import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = await register(form);
    if (success) navigate("/");
  };

  return (
    <section className="container-pad grid min-h-[680px] items-center py-10">
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md rounded-lg bg-white p-6 shadow-soft">
        <h1 className="text-3xl font-black">Create account</h1>
        <div className="mt-6 space-y-4">
          <div>
            <label className="label">Name</label>
            <input
              className="field"
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </div>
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
          {loading ? "Creating..." : "Register"}
        </button>
        <p className="mt-4 text-center text-sm text-stone-600">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand-700">
            Login
          </Link>
        </p>
      </form>
    </section>
  );
};

export default Register;

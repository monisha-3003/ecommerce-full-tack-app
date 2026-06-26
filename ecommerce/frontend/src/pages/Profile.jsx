import { Edit, Mail, MapPin, Phone, Save, Shield, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, loading, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postal_code: "",
  });

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        postal_code: user.postal_code || "",
      });
    }
  }, [user]);

  const handlePhoneChange = (event) => {
    const onlyNumbers = event.target.value.replace(/\D/g, "").slice(0, 10);
    setForm({ ...form, phone: onlyNumbers });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.phone && form.phone.length !== 10) {
      return;
    }

    const success = await updateProfile(form);
    if (success) setEditing(false);
  };

  return (
    <section className="container-pad py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-black">Profile</h1>
        {!editing && (
          <button type="button" className="btn-primary" onClick={() => setEditing(true)}>
            <Edit size={18} />
            Edit Profile
          </button>
        )}
      </div>

      <div className="mt-8 max-w-3xl rounded-lg bg-white p-6 shadow-sm">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-brand-50 text-brand-700">
          <UserRound size={34} />
        </div>

        {!editing ? (
          <>
            <h2 className="mt-5 text-2xl font-black">{user.name}</h2>
            <div className="mt-5 space-y-3 text-stone-700">
              <p className="flex items-center gap-3">
                <Mail size={18} />
                {user.email}
              </p>
              <p className="flex items-center gap-3">
                <Phone size={18} />
                {user.phone || "Phone number not added"}
              </p>
              <p className="flex items-center gap-3">
                <MapPin size={18} />
                {[user.address, user.city, user.postal_code].filter(Boolean).join(", ") || "Address not added"}
              </p>
              <p className="flex items-center gap-3">
                <Shield size={18} />
                {user.role}
              </p>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="label">Name</label>
                <input className="field" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="label">Email</label>
                <input type="email" className="field" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="label">Phone number</label>
                <input
                  className="field"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  placeholder="10 digit mobile number"
                  value={form.phone}
                  onChange={handlePhoneChange}
                />
                {form.phone && form.phone.length !== 10 && (
                  <p className="mt-1 text-xs font-semibold text-rose-600">Phone number must be exactly 10 digits.</p>
                )}
              </div>
              <div>
                <label className="label">Postal code</label>
                <input className="field" value={form.postal_code} onChange={(e) => setForm({ ...form, postal_code: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className="label">Street address</label>
                <input className="field" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <div>
                <label className="label">City</label>
                <input className="field" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              </div>
              <div>
                <label className="label">Role</label>
                <input className="field bg-stone-100" value={user.role} disabled />
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="btn-primary" disabled={loading || (form.phone && form.phone.length !== 10)}>
                <Save size={18} />
                {loading ? "Saving..." : "Save Changes"}
              </button>
              <button type="button" className="btn-secondary" onClick={() => setEditing(false)}>
                <X size={18} />
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default Profile;

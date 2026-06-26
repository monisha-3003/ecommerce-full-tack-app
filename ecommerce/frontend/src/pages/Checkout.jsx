import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/imageUrl";

const Checkout = () => {
  const { cart, total, setCart } = useCart();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (event) => {
    setPhone(event.target.value.replace(/\D/g, "").slice(0, 10));
  };

  const placeOrder = async (event) => {
    event.preventDefault();

    if (phone.length !== 10) {
      toast.error("Phone number must be exactly 10 digits");
      return;
    }

    try {
      await api.post("/orders");
      setCart([]);
      toast.success("Order placed successfully");
      navigate("/orders");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not place order");
    }
  };

  return (
    <section className="container-pad py-10">
      <h1 className="text-4xl font-black">Checkout</h1>
      <form onSubmit={placeOrder} className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Shipping details</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <input className="field" placeholder="Full name" required />
            <div>
              <input
                className="field"
                placeholder="10 digit phone number"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength="10"
                value={phone}
                onChange={handlePhoneChange}
                required
              />
              {phone && phone.length !== 10 && (
                <p className="mt-1 text-xs font-semibold text-rose-600">Phone number must be exactly 10 digits.</p>
              )}
            </div>
            <input className="field md:col-span-2" placeholder="Street address" required />
            <input className="field" placeholder="City" required />
            <input className="field" placeholder="Postal code" required />
          </div>
          <p className="mt-4 text-sm text-stone-600">
            Payment is simulated for this beginner-friendly project. The order is created from your cart when submitted.
          </p>
        </div>
        <aside className="h-fit rounded-lg bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Items</h2>
          <div className="mt-4 space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between gap-4 text-sm">
                <span>{item.title} x {item.quantity}</span>
                <span className="font-semibold">{formatPrice(Number(item.price) * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-between border-t border-stone-200 pt-5 text-lg font-black">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button className="btn-primary mt-6 w-full" type="submit" disabled={!cart.length}>
            Place Order
          </button>
        </aside>
      </form>
    </section>
  );
};

export default Checkout;

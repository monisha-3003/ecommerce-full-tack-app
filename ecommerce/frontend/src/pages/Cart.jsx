import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice, getImageUrl } from "../utils/imageUrl";

const Cart = () => {
  const { cart, total, updateQuantity, removeFromCart } = useCart();

  return (
    <section className="container-pad py-10">
      <h1 className="text-4xl font-black">Cart</h1>
      {!cart.length ? (
        <div className="mt-8 rounded-lg bg-white p-10 text-center">
          <h2 className="text-xl font-bold">Your cart is empty</h2>
          <Link to="/products" className="btn-primary mt-5">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="grid gap-4 rounded-lg bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr_auto]">
                <img src={getImageUrl(item.image)} alt={item.title} className="h-28 w-full rounded-md object-cover" />
                <div>
                  <h2 className="font-bold">{item.title}</h2>
                  <p className="mt-1 text-sm text-stone-600">{formatPrice(item.price)}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      className="btn-secondary px-3"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      title="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="grid h-10 min-w-12 place-items-center rounded-md border border-stone-200 px-3 font-bold">
                      {item.quantity}
                    </span>
                    <button className="btn-secondary px-3" onClick={() => updateQuantity(item.id, item.quantity + 1)} title="Increase quantity">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <button className="btn-secondary h-11 px-3 text-rose-600" onClick={() => removeFromCart(item.id)} title="Remove item">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
          <aside className="h-fit rounded-lg bg-white p-5 shadow-sm">
            <h2 className="text-xl font-black">Order summary</h2>
            <div className="mt-5 flex justify-between border-t border-stone-200 pt-5 text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link to="/checkout" className="btn-primary mt-6 w-full">
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Cart;

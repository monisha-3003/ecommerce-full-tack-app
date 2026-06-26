import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, WalletCards } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Spinner from "../components/Spinner";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { data } = await api.get("/products");
        setProducts(data.slice(0, 8));
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <>
      <section className="bg-white">
        <div className="container-pad grid min-h-[520px] items-center gap-10 py-12 lg:grid-cols-[1fr_0.9fr]">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Fresh picks every week</p>
            <h1 className="mt-4 text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-6xl">
              Shop smarter with products that fit real life.
            </h1>
            <p className="mt-5 text-lg leading-8 text-stone-600">
              Discover curated electronics, home essentials, accessories, and fashion with a smooth cart and checkout
              experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">
                Browse Products
                <ArrowRight size={18} />
              </Link>
              <Link to="/register" className="btn-secondary">
                Create Account
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=1200&q=80"
              alt="Online shopping products"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-soft"
            />
            <div className="absolute bottom-4 left-4 rounded-lg bg-white/95 p-4 shadow-soft">
              <p className="text-sm font-semibold text-stone-600">Today&apos;s cart average</p>
              <p className="text-2xl font-black text-brand-700">₹11,999</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-pad grid gap-4 py-10 md:grid-cols-3">
        {[
          { icon: Truck, title: "Fast fulfillment", copy: "Keep stock accurate from checkout to admin review." },
          { icon: ShieldCheck, title: "Secure accounts", copy: "JWT auth, bcrypt passwords, and protected routes." },
          { icon: WalletCards, title: "Simple checkout", copy: "Cart totals, order history, and order statuses included." },
        ].map((item) => (
          <div key={item.title} className="rounded-lg border border-stone-200 bg-white p-5">
            <item.icon className="text-brand-700" size={26} />
            <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">{item.copy}</p>
          </div>
        ))}
      </section>

      <section className="container-pad py-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Featured</p>
            <h2 className="text-3xl font-black">Popular products</h2>
          </div>
          <Link to="/products" className="btn-secondary">
            View all
          </Link>
        </div>
        {loading ? (
          <Spinner />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Home;

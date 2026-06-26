import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Spinner from "../components/Spinner";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const categories = useMemo(() => ["Electronics", "Accessories", "Home", "Fashion", "Fitness", "Travel"], []);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/products", { params: { search, category } });
        setProducts(data);
      } finally {
        setLoading(false);
      }
    };

    const delay = setTimeout(loadProducts, 250);
    return () => clearTimeout(delay);
  }, [search, category]);

  return (
    <section className="container-pad py-10">
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Catalog</p>
          <h1 className="text-4xl font-black">Products</h1>
        </div>
        <div className="grid w-full gap-3 md:max-w-2xl md:grid-cols-[1fr_220px]">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input
              className="field pl-10"
              placeholder="Search products"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <select className="field" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <Spinner />
      ) : products.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-stone-300 bg-white p-10 text-center">
          <h2 className="text-xl font-bold">No products found</h2>
          <p className="mt-2 text-stone-600">Try a different search or category.</p>
        </div>
      )}
    </section>
  );
};

export default Products;

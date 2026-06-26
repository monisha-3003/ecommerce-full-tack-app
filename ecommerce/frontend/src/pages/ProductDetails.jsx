import { ArrowLeft, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import Spinner from "../components/Spinner";
import { useCart } from "../context/CartContext";
import { formatPrice, getImageUrl } from "../utils/imageUrl";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) return <Spinner />;
  if (!product) return <div className="container-pad py-10">Product not found.</div>;

  return (
    <section className="container-pad py-10">
      <Link to="/products" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
        <ArrowLeft size={18} />
        Back to products
      </Link>
      <div className="grid gap-8 lg:grid-cols-2">
        <img src={getImageUrl(product.image)} alt={product.title} className="aspect-[4/3] w-full rounded-lg object-cover" />
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700">{product.category}</p>
          <h1 className="mt-3 text-4xl font-black">{product.title}</h1>
          <p className="mt-4 text-3xl font-black text-brand-700">{formatPrice(product.price)}</p>
          <p className="mt-5 leading-7 text-stone-600">{product.description}</p>
          <p className="mt-4 text-sm font-semibold text-stone-700">{product.stock} items available</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              className="field w-28"
              onChange={(event) => setQuantity(Number(event.target.value))}
            />
            <button
              type="button"
              className="btn-primary"
              disabled={product.stock < 1}
              onClick={() => addToCart(product.id, quantity)}
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;

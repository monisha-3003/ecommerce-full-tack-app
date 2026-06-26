import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice, getImageUrl } from "../utils/imageUrl";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <article className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link to={`/products/${product.id}`} className="block">
        <img src={getImageUrl(product.image)} alt={product.title} className="h-56 w-full object-cover" />
      </Link>
      <div className="space-y-3 p-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{product.category}</p>
          <Link to={`/products/${product.id}`} className="mt-1 block text-lg font-bold text-ink hover:text-brand-700">
            {product.title}
          </Link>
        </div>
        <p className="line-clamp-2 text-sm text-stone-600">{product.description}</p>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xl font-bold text-ink">{formatPrice(product.price)}</span>
          <button
            type="button"
            className="btn-primary px-3 py-2"
            onClick={() => addToCart(product.id, 1)}
            disabled={product.stock < 1}
            title="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
        <p className="text-xs text-stone-500">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>
      </div>
    </article>
  );
};

export default ProductCard;

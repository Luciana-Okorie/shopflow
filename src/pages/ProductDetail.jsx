import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";
import { useCart } from "../context/CartContext";
import ErrorMessage from "../components/ErrorMessage";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 grid sm:grid-cols-2 gap-8">
        <div className="skeleton aspect-square" />
        <div className="space-y-3">
          <div className="skeleton h-6 w-3/4" />
          <div className="skeleton h-4 w-1/3" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-8 w-1/4" />
        </div>
      </div>
    );
  }

  if (error) return <ErrorMessage message={error} onRetry={() => navigate(0)} />;
  if (!product) return null;

  function handleAddToCart() {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/products" className="text-sm text-brand-600 hover:underline">
        ← Back to products
      </Link>

      <div className="grid sm:grid-cols-2 gap-10 mt-4">
        <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover" />
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">{product.category}</p>
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-500">★ {product.rating}</span>
            <span className="text-gray-400 text-sm">({product.stock} in stock)</span>
          </div>

          <p className="text-gray-600 dark:text-gray-400 mb-6">{product.description}</p>

          <p className="text-3xl font-bold text-brand-600 mb-6">${product.price}</p>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium">Quantity</span>
            <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-md">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-1.5 text-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="px-4 text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="px-3 py-1.5 text-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full sm:w-auto px-8 py-3 bg-brand-600 text-white font-semibold rounded-lg hover:bg-brand-700 transition"
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

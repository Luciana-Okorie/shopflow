import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, subtotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-lg font-medium mb-2">Your cart is empty</p>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link
          to="/products"
          className="inline-block px-6 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border border-gray-200 dark:border-gray-800 rounded-lg p-3"
          >
            <img src={item.thumbnail} alt={item.title} className="w-20 h-20 object-cover rounded-md" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm line-clamp-1">{item.title}</p>
              <p className="text-gray-500 text-sm">${item.price} each</p>
            </div>
            <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-md">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="px-3 text-sm">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <p className="font-semibold w-16 text-right text-sm">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 text-sm hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-6 flex flex-col items-end gap-2">
        <div className="flex justify-between w-full sm:w-64 text-sm text-gray-500">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between w-full sm:w-64 font-bold text-lg">
          <span>Total</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <button
          onClick={() => navigate("/checkout")}
          className="mt-4 w-full sm:w-64 px-6 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

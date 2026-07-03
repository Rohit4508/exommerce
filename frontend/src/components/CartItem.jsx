import { useCart } from "../context/CartContext";

const API_BASE = "http://localhost:5000";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-200">
      <img
        src={`${API_BASE}${item.image}`}
        alt={item.name}
        className="w-20 h-20 object-cover rounded"
      />

      <div className="flex-1">
        <p className="font-medium text-gray-900">{item.name}</p>
        <p className="text-sm text-gray-500">₹{item.price}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
          className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100"
        >
          -
        </button>
        <span className="w-6 text-center">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
          className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100"
        >
          +
        </button>
      </div>

      <p className="w-20 text-right font-medium">₹{item.price * item.quantity}</p>

      <button
        onClick={() => removeFromCart(item.productId)}
        className="text-red-500 hover:text-red-700 text-sm"
      >
        Remove
      </button>
    </div>
  );
}

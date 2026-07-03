import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { items, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  function handleCheckout() {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate("/checkout");
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <p className="text-gray-500 mb-4">Your cart is empty.</p>
        <Link to="/" className="text-gray-900 underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Your Cart</h1>

      {items.map((item) => (
        <CartItem key={item.productId} item={item} />
      ))}

      <div className="flex items-center justify-between mt-6">
        <p className="text-lg font-semibold">Total: ₹{total}</p>
        <button
          onClick={handleCheckout}
          className="rounded bg-gray-900 px-5 py-2 text-white hover:bg-gray-700"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

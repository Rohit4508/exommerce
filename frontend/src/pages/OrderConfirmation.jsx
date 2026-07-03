import { Link, useParams } from "react-router-dom";

export default function OrderConfirmation() {
  const { orderId } = useParams();

  return (
    <div className="max-w-lg mx-auto px-6 py-16 text-center">
      <h1 className="text-2xl font-semibold text-gray-900 mb-2">Order Placed!</h1>
      <p className="text-gray-600 mb-6">
        Thanks for your order. Your order ID is{" "}
        <span className="font-mono text-gray-900">{orderId}</span>.
      </p>
      <div className="flex justify-center gap-4">
        <Link to="/orders" className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700">
          View My Orders
        </Link>
        <Link to="/" className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-100">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

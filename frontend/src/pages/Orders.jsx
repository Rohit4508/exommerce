import { useEffect, useState } from "react";
import api from "../api/axios";

const STATUS_COLORS = {
  Pending: "bg-yellow-100 text-yellow-800",
  Shipped: "bg-blue-100 text-blue-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/orders/my")
      .then((res) => setOrders(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-16 text-gray-500">Loading...</p>;

  if (orders.length === 0) {
    return <p className="text-center mt-16 text-gray-500">You haven't placed any orders yet.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="font-mono text-sm text-gray-500">{order._id}</p>
              <span
                className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[order.orderStatus]}`}
              >
                {order.orderStatus}
              </span>
            </div>

            <ul className="text-sm text-gray-700 mb-2">
              {order.items.map((item, i) => (
                <li key={i}>
                  {item.name} × {item.quantity}
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between text-sm">
              <p className="text-gray-500">
                Payment: <span className="font-medium">{order.paymentStatus}</span>
              </p>
              <p className="font-semibold">₹{order.totalAmount}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

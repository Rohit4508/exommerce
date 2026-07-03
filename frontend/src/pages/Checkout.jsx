import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: user?.name || "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setAddress({ ...address, [e.target.name]: e.target.value });
  }

  async function handlePay(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // 1. Create our own order record first (status: pending payment)
      const orderItems = items.map((item) => ({
        product: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      }));

      const { data: order } = await api.post("/orders", {
        items: orderItems,
        shippingAddress: address,
        totalAmount: total,
      });

      // 2. Ask our backend to create a matching Razorpay order
      const { data: razorpayData } = await api.post("/payment/create-order", {
        amount: total,
        orderId: order._id,
      });

      // 3. Open the Razorpay checkout modal
      const options = {
        key: razorpayData.keyId,
        amount: razorpayData.amount,
        currency: razorpayData.currency,
        name: "Exommerce",
        description: "Order Payment",
        order_id: razorpayData.razorpayOrderId,
        handler: async function (response) {
          try {
            await api.post("/payment/verify", {
              orderId: order._id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            clearCart();
            navigate(`/order-confirmation/${order._id}`);
          } catch (err) {
            setError("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: address.fullName,
          contact: address.phone,
        },
        theme: { color: "#111827" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError(err.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Checkout</h1>

      <form onSubmit={handlePay} className="space-y-4">
        <input
          name="fullName"
          placeholder="Full name"
          value={address.fullName}
          onChange={handleChange}
          required
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
        <input
          name="street"
          placeholder="Street address"
          value={address.street}
          onChange={handleChange}
          required
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
        <div className="flex gap-4">
          <input
            name="city"
            placeholder="City"
            value={address.city}
            onChange={handleChange}
            required
            className="flex-1 rounded border border-gray-300 px-3 py-2"
          />
          <input
            name="state"
            placeholder="State"
            value={address.state}
            onChange={handleChange}
            required
            className="flex-1 rounded border border-gray-300 px-3 py-2"
          />
        </div>
        <div className="flex gap-4">
          <input
            name="pincode"
            placeholder="Pincode"
            value={address.pincode}
            onChange={handleChange}
            required
            className="flex-1 rounded border border-gray-300 px-3 py-2"
          />
          <input
            name="phone"
            placeholder="Phone"
            value={address.phone}
            onChange={handleChange}
            required
            className="flex-1 rounded border border-gray-300 px-3 py-2"
          />
        </div>

        <p className="text-lg font-semibold">Total: ₹{total}</p>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-gray-900 py-2 text-white hover:bg-gray-700 disabled:opacity-50"
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </form>
    </div>
  );
}

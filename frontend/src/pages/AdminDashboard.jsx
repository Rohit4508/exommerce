import { useEffect, useState } from "react";
import api from "../api/axios";

const API_BASE = "http://localhost:5000";
const EMPTY_FORM = { name: "", description: "", price: "", category: "", stock: "" };
const ORDER_STATUSES = ["Pending", "Shipped", "Delivered", "Cancelled"];

export default function AdminDashboard() {
  const [tab, setTab] = useState("products");

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Admin Dashboard</h1>

      <div className="flex gap-4 mb-6 border-b border-gray-200">
        <button
          onClick={() => setTab("products")}
          className={`pb-2 px-1 ${tab === "products" ? "border-b-2 border-gray-900 font-medium" : "text-gray-500"}`}
        >
          Products
        </button>
        <button
          onClick={() => setTab("orders")}
          className={`pb-2 px-1 ${tab === "orders" ? "border-b-2 border-gray-900 font-medium" : "text-gray-500"}`}
        >
          Orders
        </button>
      </div>

      {tab === "products" ? <ProductsTab /> : <OrdersTab />}
    </div>
  );
}

function ProductsTab() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function loadProducts() {
    api.get("/products").then((res) => setProducts(res.data));
  }

  useEffect(loadProducts, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function startEdit(product) {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
    });
    setImageFile(null);
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!editingId && !imageFile) {
      setError("Please choose a product image");
      return;
    }

    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    if (imageFile) data.append("image", imageFile);

    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, data);
      } else {
        await api.post("/products", data);
      }
      resetForm();
      loadProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    loadProducts();
  }

  return (
    <div className="grid sm:grid-cols-2 gap-8">
      <form onSubmit={handleSubmit} className="space-y-3">
        <h2 className="font-medium text-gray-900">
          {editingId ? "Edit Product" : "Add Product"}
        </h2>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
        <div className="flex gap-3">
          <input
            name="price"
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
            className="flex-1 rounded border border-gray-300 px-3 py-2"
          />
          <input
            name="stock"
            type="number"
            placeholder="Stock"
            value={form.stock}
            onChange={handleChange}
            required
            className="flex-1 rounded border border-gray-300 px-3 py-2"
          />
        </div>
        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          className="w-full text-sm"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-100"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {products.map((product) => (
          <div
            key={product._id}
            className="flex items-center gap-3 border border-gray-200 rounded-lg p-3"
          >
            <img
              src={`${API_BASE}${product.image}`}
              alt={product.name}
              className="w-14 h-14 object-cover rounded"
            />
            <div className="flex-1">
              <p className="font-medium text-gray-900">{product.name}</p>
              <p className="text-sm text-gray-500">
                ₹{product.price} · {product.stock} in stock
              </p>
            </div>
            <button
              onClick={() => startEdit(product)}
              className="text-sm text-gray-700 hover:underline"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(product._id)}
              className="text-sm text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersTab() {
  const [orders, setOrders] = useState([]);

  function loadOrders() {
    api.get("/orders").then((res) => setOrders(res.data));
  }

  useEffect(loadOrders, []);

  async function handleStatusChange(id, orderStatus) {
    await api.put(`/orders/${id}/status`, { orderStatus });
    loadOrders();
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <div key={order._id} className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="font-mono text-sm text-gray-500">{order._id}</p>
            <p className="text-sm text-gray-700">{order.user?.name} ({order.user?.email})</p>
          </div>

          <ul className="text-sm text-gray-700 mb-3">
            {order.items.map((item, i) => (
              <li key={i}>
                {item.name} × {item.quantity}
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between text-sm">
            <p className="text-gray-500">
              Payment: <span className="font-medium">{order.paymentStatus}</span> · ₹
              {order.totalAmount}
            </p>
            <select
              value={order.orderStatus}
              onChange={(e) => handleStatusChange(order._id, e.target.value)}
              className="rounded border border-gray-300 px-2 py-1"
            >
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}

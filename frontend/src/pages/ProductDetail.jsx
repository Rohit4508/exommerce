import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";

const API_BASE = "http://localhost:5000";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) {
    return <p className="text-center mt-16 text-gray-500">Loading...</p>;
  }

  function handleAddToCart() {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 grid sm:grid-cols-2 gap-8">
      <img
        src={`${API_BASE}${product.image}`}
        alt={product.name}
        className="w-full rounded-lg object-cover"
      />

      <div>
        <h1 className="text-2xl font-semibold text-gray-900">{product.name}</h1>
        <p className="text-sm text-gray-500 mt-1">{product.category}</p>
        <p className="text-xl font-semibold text-gray-900 mt-4">₹{product.price}</p>
        <p className="text-gray-700 mt-4">{product.description}</p>
        <p className="text-sm text-gray-500 mt-2">
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </p>

        <div className="flex items-center gap-3 mt-6">
          <input
            type="number"
            min={1}
            max={product.stock}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-20 rounded border border-gray-300 px-3 py-2"
          />
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700 disabled:opacity-50"
          >
            {added ? "Added!" : "Add to Cart"}
          </button>
          <button
            onClick={() => navigate("/cart")}
            className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-100"
          >
            View Cart
          </button>
        </div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";

const API_BASE = "http://localhost:5000";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product._id}`}
      className="block rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
    >
      <img
        src={`${API_BASE}${product.image}`}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-medium text-gray-900 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
        <p className="mt-2 font-semibold text-gray-900">₹{product.price}</p>
      </div>
    </Link>
  );
}

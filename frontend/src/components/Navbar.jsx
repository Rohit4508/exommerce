import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
      <Link to="/" className="text-xl font-semibold text-gray-900">
        Exommerce
      </Link>

      <div className="flex items-center gap-6 text-sm">
        <Link to="/" className="text-gray-700 hover:text-gray-900">
          Home
        </Link>
        <Link to="/cart" className="text-gray-700 hover:text-gray-900">
          Cart {cartCount > 0 && `(${cartCount})`}
        </Link>

        {user ? (
          <>
            <Link to="/orders" className="text-gray-700 hover:text-gray-900">
              My Orders
            </Link>
            {user.role === "admin" && (
              <Link to="/admin" className="text-gray-700 hover:text-gray-900">
                Admin
              </Link>
            )}
            <span className="text-gray-500">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="rounded bg-gray-900 px-3 py-1.5 text-white hover:bg-gray-700"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-700 hover:text-gray-900">
              Login
            </Link>
            <Link
              to="/register"
              className="rounded bg-gray-900 px-3 py-1.5 text-white hover:bg-gray-700"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

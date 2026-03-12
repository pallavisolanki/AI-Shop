import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearCart();
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-gray-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide">
          <span className="text-blue-500">AI</span> Shop
        </h1>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-blue-400 transition">Home</Link>

          <Link to="/cart" className="hover:text-blue-400 transition">
            Cart 
            <span className="ml-1 bg-blue-600 text-xs px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          </Link>

          {user ? (
            <>
              <span className="text-gray-400">{user.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-1.5 rounded-md hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-400 transition">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 px-4 py-1.5 rounded-md hover:bg-blue-700 transition"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-2xl transition duration-300 border">
      <h3 className="text-xl font-semibold mb-3 text-gray-800">
        {product.title}
      </h3>

      <p className="text-lg font-bold text-blue-600 mb-5">
        ${product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
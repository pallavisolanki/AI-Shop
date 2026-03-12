import { useCart } from "../context/CartContext";
import axios from "axios";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("your_stripe_public_key");

export default function Checkout() {
  const { cart } = useCart();

  const handleCheckout = async () => {
    const stripe = await stripePromise;

    const { data } = await axios.post(
      "http://localhost:5000/api/payment/create-checkout-session",
      { items: cart }
    );

    await stripe.redirectToCheckout({ sessionId: data.id });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-10 text-center">
        <h2 className="text-2xl font-bold mb-6">Secure Checkout</h2>
        <button
          onClick={handleCheckout}
          className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition text-lg font-semibold"
        >
          Pay with Stripe
        </button>
      </div>
    </div>
  );
}
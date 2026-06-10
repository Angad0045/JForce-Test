import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./navbar";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);
  const navigate = useNavigate();

  const fetchCart = async () => {
    const endpoint = "/user/profile";
    try {
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: "GET",
        credentials: "include",
      });

      const result = await response.json();

      if (response.ok) {
        setCartItems(result.data?.cart || []);
      }
    } catch (err) {
      console.log("Error fetching cart:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    const endpoint = "/cart/checkout";
    try {
      setCheckingOut(true);
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      const result = await response.json();

      if (response.ok) {
        alert(
          `🎉 Purchase Complete! Your order status is: ${result.orderStatus}`,
        );
        navigate("/history");
      } else {
        alert(result.message || "Checkout failed.");
      }
    } catch (err) {
      console.log("Checkout Error:", err);
    } finally {
      setCheckingOut(false);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const productPrice = item.productId?.price || 0;
      return total + productPrice * item.quantity;
    }, 0);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <>
      <div className="min-h-screen w-full bg-slate-50 pt-24 pb-12">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-6">
            Your Shopping Cart
          </h2>

          {loading ? (
            <p className="text-slate-500 text-center">Loading your cart...</p>
          ) : cartItems.length === 0 ? (
            <div className="text-center bg-white p-10 rounded-2xl shadow">
              <p className="text-slate-500 font-medium mb-4">
                Your cart is completely empty!
              </p>
              <button
                className="px-6 py-2 bg-emerald-500 text-white rounded-full font-bold hover:bg-emerald-600 transition-colors"
                onClick={() => navigate("/")}
              >
                Go Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-2xl shadow border border-slate-100">
                {cartItems.map((item) => (
                  <div
                    key={item._id}
                    className="flex justify-between items-center border-b border-slate-100 py-4 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <h4 className="font-bold text-lg text-slate-800">
                        {item.productId?.title || "Unknown Product"}
                      </h4>
                      <p className="text-sm text-slate-400 mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <span className="font-bold text-xl text-slate-700">
                      ${(item.productId?.price || 0) * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-2xl shadow border border-slate-100 space-y-4">
                <div className="flex justify-between items-center font-extrabold text-2xl text-slate-800">
                  <span>Grand Total:</span>
                  <span className="text-emerald-600">${calculateTotal()}</span>
                </div>

                <button
                  disabled={checkingOut}
                  className="w-full py-3.5 bg-amber-400 hover:bg-amber-500 disabled:bg-amber-200 text-amber-950 font-extrabold rounded-xl transition-colors text-lg shadow-sm"
                  onClick={handleCheckout}
                >
                  {checkingOut ? "Processing..." : "Buy Now"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;

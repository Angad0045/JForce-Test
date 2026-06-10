import { useState, useEffect } from "react";
import Navbar from "./navbar";

const OrderHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      const endpoint = "/user/profile";
      try {
        const response = await fetch(`http://localhost:3000${endpoint}`, {
          method: "GET",
          credentials: "include",
        });

        const result = await response.json();

        if (response.ok) {
          setHistory(result.data?.purchaseHistory || []);
        }
      } catch (err) {
        console.error("Error fetching history:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <>
      <div className="min-h-screen w-full bg-slate-50 pt-24 pb-12">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-6">
            Your Purchase History
          </h2>

          {loading ? (
            <p className="text-slate-500 text-center">
              Loading order history...
            </p>
          ) : history.length === 0 ? (
            <div className="text-center bg-white p-10 rounded-2xl shadow border border-slate-100">
              <p className="text-slate-500 font-medium">
                You haven't bought anything yet!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((order) => (
                <div
                  key={order._id}
                  className="bg-white p-6 rounded-2xl shadow border border-slate-100"
                >
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
                    <p className="text-sm font-medium text-slate-400">
                      Ordered on:{" "}
                      {new Date(order.purchaseDate).toLocaleDateString()}
                    </p>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === "Delivered"
                          ? "bg-emerald-100 text-emerald-700"
                          : order.status === "Shipped"
                            ? "bg-blue-100 text-blue-700"
                            : order.status === "Out for Delivery"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="divide-y divide-slate-50">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between text-sm py-2.5 first:pt-0 last:pb-0"
                      >
                        <span className="text-slate-700 font-medium">
                          {item.title}{" "}
                          <span className="text-slate-400 font-normal">
                            x{item.quantity}
                          </span>
                        </span>
                        <span className="font-bold text-slate-600">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center border-t border-slate-100 pt-4 mt-4 font-extrabold text-xl text-emerald-600">
                    <span className="text-slate-800 text-lg">Total Paid:</span>
                    <span>${order.totalAmount}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default OrderHistory;

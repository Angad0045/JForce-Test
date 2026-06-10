import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = async () => {
    const endpoint = "/logout";
    try {
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      if (response.ok) {
        console.log("Logged out from server successfully");
        navigate("/login");
      } else {
        console.log("Server failed to clear session");
        navigate("/login");
      }
    } catch (err) {
      console.log("Logout API Error", err);
      navigate("/login");
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-emerald-600 w-full px-6 py-4 flex items-center justify-between z-50 shadow-md">
      <h1
        className="font-black text-white text-2xl tracking-wide cursor-pointer select-none"
        onClick={() => navigate("/")}
      >
        E-Commerce
      </h1>

      <div className="flex items-center gap-4">
        <button
          className="px-4 py-2 font-bold text-white hover:text-emerald-100 transition-colors rounded-lg text-sm"
          onClick={() => navigate("/product")}
        >
          Add Product
        </button>

        <button
          className="px-4 py-2 font-bold text-white hover:text-emerald-100 transition-colors rounded-lg text-sm"
          onClick={() => navigate("/history")}
        >
          Orders
        </button>

        <button
          className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white transition-colors rounded-full font-bold text-sm shadow-sm"
          onClick={() => navigate("/cart")}
        >
          View Cart
        </button>

        <button
          className="px-5 py-2.5 bg-rose-100 hover:bg-rose-200 text-rose-700 transition-colors rounded-full font-bold text-sm"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;

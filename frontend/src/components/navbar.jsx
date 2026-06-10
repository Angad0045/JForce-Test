import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/login");
  };
  return (
    <div className="fixed top-0 bg-green-500 w-full px-10 py-1.5 flex items-center justify-between ">
      <h1 className="font-black cursor-pointer" onClick={() => navigate("/")}>
        E-Commerce
      </h1>
      <div className="flex items-center gap-5">
        <button
          className="w-25 h-10 font-medium"
          onClick={() => navigate("/product")}
        >
          Add Product
        </button>
        <button
          className="w-25 h-10 bg-green-200 hover:bg-green-300 transition-colors rounded-full font-medium"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;

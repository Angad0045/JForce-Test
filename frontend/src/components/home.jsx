import { useState, useEffect } from "react";
import Navbar from "./navbar";

const ProductCard = ({ id, title, description, price, onDeleteSuccess }) => {
  const [isAdding, setIsAdding] = useState(false);
  const handleDelete = async () => {
    const endpoint = "/product/remove";
    try {
      const payload = { id: id };
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        console.log(`${title} deleted successfully from database`);
        if (onDeleteSuccess) onDeleteSuccess(id);
      }
    } catch (err) {
      console.log("Delete API Error", err);
    }
  };

  const handleAddToCart = async () => {
    const endpoint = "/cart/add";
    try {
      setIsAdding(true);

      const payload = {
        productId: id,
        quantity: 1,
      };

      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert(`${title} added to cart!`);
      } else {
        alert("Failed to add item to cart");
      }
    } catch (err) {
      console.log("Cart API Error", err);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="bg-white w-sm flex flex-col gap-1 p-5 rounded-3xl shadow-md cursor-pointer">
      <h1 className="text-2xl font-black">{title}</h1>
      <p className="text-xs text-black/50 line-clamp-2">{description}</p>
      <h5 className="mt-5 font-semibold">${price}</h5>

      <div className="flex gap-3 mt-5 w-full">
        <button
          disabled={isAdding}
          className="flex-1 h-10 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white transition-colors rounded-full font-medium"
          onClick={handleAddToCart}
        >
          {isAdding ? "Adding..." : "Add to Cart"}
        </button>

        <button
          className="h-10 px-4 bg-red-200 hover:bg-red-300 text-red-800 transition-colors rounded-full font-medium"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    const endpoint = "/product";
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }
      setProducts(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveProductFromState = (productId) => {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product._id !== productId),
    );
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <div className="mt-11.5 h-screen w-full bg-green-50">
        <Navbar />
        {loading && <p className="text-center mt-5">Loading products...</p>}
        {error && <p className="text-center text-red-500 mt-5">{error}</p>}
        <div className="max-w-4xl flex flex-wrap gap-5 p-10">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              id={product._id}
              title={product.title}
              description={product.description}
              price={product.price}
              onDeleteSuccess={handleRemoveProductFromState}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;

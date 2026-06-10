import { useState } from "react";
import Navbar from "./navbar";
import { useEffect } from "react";

const ProductCard = ({ title, description, price }) => {
  const [deleteTitle, setDeleteTitle] = useState("");
  const endpoint = "/product/remove";
  const payload = "";
  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.log("API Error", err);
    }
  };

  return (
    <div className="bg-white w-sm flex flex-col gap-1 p-5 rounded-3xl shadow-md cursor-pointer">
      <h1 className="text-2xl font-black">{title}</h1>
      <p className="text-xs text-black/50 line-clamp-2">{description}</p>
      <h5 className="mt-5 font-semibold">${price}</h5>
      <button
        className="w-25 h-10 bg-green-200 hover:bg-green-300 transition-colors rounded-full font-medium mt-5 mx-auto"
        onClick={(e) => {
          // handleDelete();
          setDeleteTitle(e.currentTarget.textContent);
        }}
      >
        Delete
      </button>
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
      // console.log(result.data);
      setProducts(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <>
      <div className="mt-11.5 h-screen w-full bg-green-50">
        <Navbar />
        <div className="max-w-4xl flex gap-5 p-10">
          {products.map((product) => (
            <ProductCard
              key={product.title}
              title={product.title}
              description={product.description}
              price={product.price}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;

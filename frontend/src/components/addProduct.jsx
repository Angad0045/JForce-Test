import { useState } from "react";
import Navbar from "./navbar";

const AddProduct = () => {
  const [product, setProduct] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const endpoint = "/product/add";
    const payload = {
      title: product.title,
      description: product.description,
      category: product.category,
      price: product.price,
    };
    try {
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      console.log("Success:", result);
      setProduct({
        title: "",
        description: "",
        category: "",
        price: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-green-50 h-screen w-full flex flex-col items-center justify-center">
        <Navbar />
        <form
          onSubmit={handleSubmit}
          className="bg-white max-w-md w-full flex flex-col gap-2.5 px-5 py-10 rounded-xl"
        >
          {error && (
            <p className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">
              {error}
            </p>
          )}
          <input
            type="text"
            name="title"
            value={product.title}
            placeholder="Category"
            onChange={handleChange}
            required
            className="h-10 w-full bg-white px-4 border rounded-lg focus:outline-green-300"
          />

          <textarea
            name="description"
            value={product.description}
            placeholder="Description"
            onChange={handleChange}
            rows={2}
            required
            className="w-full bg-white px-4 py-1 border rounded-lg focus:outline-green-300"
          ></textarea>

          <input
            type="text"
            name="category"
            value={product.category}
            placeholder="Category"
            onChange={handleChange}
            required
            className="h-10 w-full bg-white px-4 border rounded-lg focus:outline-green-300"
          />
          <input
            type="text"
            name="price"
            value={product.price}
            placeholder="Price"
            onChange={handleChange}
            required
            className="h-10 w-full bg-white px-4 border rounded-lg focus:outline-green-300"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 bg-green-200 hover:bg-green-300 disabled:bg-gray-200 transition-colors rounded-full font-medium"
          >
            Add
          </button>
        </form>
      </div>
    </>
  );
};

export default AddProduct;

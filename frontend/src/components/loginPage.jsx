import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "angad@gmail.com",
    password: "Angad1141@",
  });
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const endpoint = isLogin ? "/login" : "/signup";
    const payload = isLogin
      ? { email: data.email, password: data.password }
      : { name: data.name, email: data.email, password: data.password };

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
      navigate("/");
      console.log("Success:", result);
      setData({ name: "", email: "", password: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-green-50 h-screen w-full flex flex-col items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white/50 max-w-md w-full flex flex-col gap-2.5 p-5 rounded-xl shadow-sm"
      >
        <h2 className="text-xl font-bold text-center text-gray-700 mb-2">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        {error && (
          <p className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">
            {error}
          </p>
        )}

        {!isLogin && (
          <input
            type="text"
            name="name"
            value={data.name}
            placeholder="Enter your Name"
            onChange={handleChange}
            required
            className="h-10 w-full bg-white px-4 border rounded-lg focus:outline-green-300"
          />
        )}

        <input
          type="email"
          name="email"
          value={data.email}
          placeholder="Enter your Email"
          onChange={handleChange}
          required
          className="h-10 w-full bg-white px-4 border rounded-lg focus:outline-green-300"
        />

        <input
          type="password"
          name="password"
          value={data.password}
          placeholder="Enter your Password"
          onChange={handleChange}
          required
          className="h-10 w-full bg-white px-4 border rounded-lg focus:outline-green-300"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full h-10 bg-green-200 hover:bg-green-300 disabled:bg-gray-200 transition-colors rounded-full font-medium"
        >
          {loading ? "Processing..." : isLogin ? "Sign in" : "Sign up"}
        </button>

        <p className="text-sm text-center mt-2">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            className="font-black cursor-pointer text-green-400 ml-1"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
          >
            {isLogin ? "Sign up" : "Sign in"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;

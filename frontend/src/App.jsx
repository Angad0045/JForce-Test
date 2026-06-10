import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/home";
import LoginPage from "./components/loginPage";
import AddProduct from "./components/addProduct";
import OrderHistory from "./components/history";
import Cart from "./components/cart";

function App() {
  return (
    <>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/product" element={<AddProduct />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/history" element={<OrderHistory />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

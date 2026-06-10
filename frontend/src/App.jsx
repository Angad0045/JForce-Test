import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/home";
import LoginPage from "./components/loginPage";
import AddProduct from "./components/addProduct";

function App() {
  return (
    <>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/product" element={<AddProduct />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

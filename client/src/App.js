import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import UploadOrder from "./Pages/UploadOrder";
import MyOrders from "./Pages/MyOrders";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Success from "./Pages/Success";
import Cancel from "./Pages/Cancel";

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/upload" element={<UploadOrder />} />

        <Route path="/orders" element={<MyOrders />} />

        <Route path="/login" element={<Login />} />
        <Route path="/success" element={<Success />} />
        <Route path="/cancel" element={<Cancel />} />

        <Route path="/register" element={<Register />} />  {/* added */}

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
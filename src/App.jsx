import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import ProductDetail from "./pages/ProductDetail";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import OrderHistory from "./pages/OrderHistory";
import OrderDetail from "./pages/OrderDetail";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Trang chủ (Yêu cầu đăng nhập mới xem được nội dung bên trong Home) */}
        <Route path="/" element={<Home />} />

        {/* 2. Trang Đăng nhập */}
        <Route path="/login" element={<Login />} />

        {/* 3. Trang Đăng ký */}
        <Route path="/register" element={<Register />} />

        <Route path="/cart" element={<CartPage />} />

        <Route path="/product/:id" element={<ProductDetail />} />

        <Route path="/checkout" element={<CheckoutPage />} />

        <Route path="/orders/history" element={<OrderHistory />} />

        <Route path="/orders/:orderId" element={<OrderDetail />} />

        {/* 4. Nếu người dùng gõ link linh tinh (vd: /abcxyz) -> Tự động đá về Login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

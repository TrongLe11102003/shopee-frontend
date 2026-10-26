import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api";
import "./Header.css";

const Header = () => {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const res = await api.get("/users/myInfo");
          setUser(res.data.result);
          const cartRes = await api.get("/cart");
          const items = cartRes.data.result;
          const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
          setCartCount(totalQty);
          // eslint-disable-next-line no-unused-vars
        } catch (err) {
          localStorage.removeItem("token");
          setUser(null);
          setCartCount(0);
        }
      }
    };
    fetchUser();
  }, []);

  // Hàm xử lý click giỏ hàng
  const handleCartClick = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      navigate("/cart");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setCartCount(0);
    navigate("/login");
  };

  return (
    <header className="shopee-header-container">
      {/* Top Bar giữ nguyên nội dung cũ của bạn */}
      <div className="shopee-top-bar">
        <div className="top-bar-content max-w-7xl mx-auto flex justify-between text-white text-xs py-1 px-4">
          <div className="flex gap-3">
            <span>Kênh Người Bán</span>
            <span>Trở thành Người bán Shopee</span>
            <span>Tải ứng dụng</span>
            <span>Kết nối</span>
          </div>
          <div className="flex gap-4 items-center">
            <span>Thông báo</span>
            <span>Hỗ trợ</span>
            <span>Tiếng Việt</span>
            {user ? (
              <div className="flex gap-2 items-center cursor-pointer group relative py-2">
                {/* Avatar giả lập hoặc Icon User */}
                <div className="w-5 h-5 bg-gray-300 rounded-full overflow-hidden border border-white">
                  <svg viewBox="0 0 24 24" fill="white">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <span className="font-medium hover:opacity-80">
                  {user.username}
                </span>

                <div className="hidden group-hover:block absolute top-full right-0 bg-white text-black shadow-lg z-50 rounded-sm min-w-[150px] py-1 mt-1 border border-gray-100">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-50 hover:text-[#00bfa5] text-sm transition-colors"
                  >
                    Tài khoản của tôi
                  </Link>

                  <Link
                    to="/orders/history"
                    className="block px-4 py-2 hover:bg-gray-50 hover:text-[#00bfa5] text-sm transition-colors"
                  >
                    Đơn mua
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 hover:text-[#00bfa5] text-sm border-t border-gray-100 transition-colors"
                  >
                    Đăng xuất
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link to="/register" className="font-medium">
                  Đăng ký
                </Link>
                <span className="opacity-50">|</span>
                <Link to="/login" className="font-medium">
                  Đăng nhập
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="shopee-main-header py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-10">
          <Link to="/" className="text-white text-4xl font-bold">
            Shopee
          </Link>
          <div className="flex-1 bg-white p-1 rounded-sm flex">
            <input
              type="text"
              className="flex-1 outline-none px-2"
              placeholder="Shopee bao ship 0Đ - Đăng ký ngay!"
            />
            <button className="bg-[#ee4d2d] px-6 py-2 rounded-sm">
              <svg width="19" height="19" viewBox="0 0 19 19" fill="white">
                <path d="m18.5 17-4.4-4.4a7.6 7.6 0 1 0-1.1 1.1l4.4 4.4a.8.8 0 0 0 1.1-1.1ZM2.3 8.1a5.8 5.8 0 1 1 5.8 5.8 5.8 5.8 0 0 1-5.8-5.8Z" />
              </svg>
            </button>
          </div>

          {/* Sửa lại phần giỏ hàng: dùng div + onClick thay vì Link */}
          <div onClick={handleCartClick} className="cursor-pointer">
            <div className="relative w-[26px] h-[26px]">
              <svg
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="white"
                className="block"
              >
                <path d="M10 22a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm11 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM6 2v2h2l3.6 7.6-1.4 2.5a2 2 0 0 0 1.8 2.9H23v-2H12l1.1-2h7.5c.8 0 1.4-.4 1.7-1l3.6-6.5a1 1 0 0 0-1-1.5H8.2L7 2H6Z" />
              </svg>

              {cartCount > 0 && (
                <span
                  className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2
                   bg-white text-[#ee4d2d]
                   rounded-full min-w-[18px] h-[18px]
                   flex items-center justify-center
                   text-[11px] font-bold border border-[#ee4d2d]"
                >
                  {cartCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

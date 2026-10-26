import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api";
import logo from "../assets/logo.png";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await api.post("/auth/token", { username, password });

      // result là AuthenticationResponse chứa token
      const token = res.data.result?.token;

      if (token) {
        // 1. Lưu token vào localStorage
        localStorage.setItem("token", token);

        // 2. Cập nhật header cho instance axios hiện tại ngay lập tức
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        // 3. Chuyển hướng về trang chủ
        // Sử dụng navigate(0) hoặc chuyển trang bình thường nếu Header của bạn có useEffect theo dõi token
        navigate("/");
        window.location.reload(); // Ép reload nhẹ để Header lấy thông tin user mới
      }
    } catch (err) {
      // Lấy message lỗi từ ApiResponse.message của Backend
      setError(
        err.response?.data?.message || "Tên đăng nhập hoặc mật khẩu không đúng",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#ee4d2d]">
      <header className="bg-white py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <span className="text-3xl font-bold text-[#ee4d2d]">Shopee</span>
            </Link>
            <span className="text-2xl text-gray-700">Đăng nhập</span>
          </div>
          <Link to="/" className="text-[#ee4d2d] text-sm">
            Bạn cần giúp đỡ?
          </Link>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto px-4 py-12">
        <div className="hidden lg:block flex-1">
          <img src={logo} alt="Shopee Banner" className="w-[450px] mx-auto" />
        </div>

        <div className="bg-white w-full max-w-[400px] p-10 rounded-sm shadow-md">
          <h2 className="text-xl font-normal mb-8">Đăng nhập</h2>

          {error && (
            <div className="bg-[#fff9fa] text-[#ff424f] p-3 text-sm mb-4 border border-[#ffb6bb]">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Email/Số điện thoại/Tên đăng nhập"
              required
              className="p-3 border border-gray-300 rounded-sm focus:border-gray-500 outline-none text-sm"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="password"
              placeholder="Mật khẩu"
              required
              className="p-3 border border-gray-300 rounded-sm focus:border-gray-500 outline-none text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              disabled={isLoading}
              className="bg-[#ee4d2d] text-white py-3 rounded-sm hover:bg-[#d73211] transition font-normal uppercase mt-2 shadow-sm"
            >
              {isLoading ? "ĐANG XỬ LÝ..." : "ĐĂNG NHẬP"}
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-gray-400">Bạn mới biết đến Shopee? </span>
            <Link to="/register" className="text-[#ee4d2d] font-medium">
              Đăng ký
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

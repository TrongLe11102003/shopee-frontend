import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api";
import logo from "../assets/logo.png";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    firstName: "",
    lastName: "",
    dob: "2000-01-01",
    gender: "MALE",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Backend: UserController -> createUser
      await api.post("/users/register", formData);
      alert("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message || "Đăng ký thất bại. Vui lòng thử lại!",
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
            <span className="text-2xl text-gray-700">Đăng ký</span>
          </div>
          <Link to="/" className="text-[#ee4d2d] text-sm">
            Bạn cần giúp đỡ?
          </Link>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto px-4 py-12">
        <div className="hidden lg:block flex-1">
          <img src={logo} alt="Banner" className="w-[450px] mx-auto" />
        </div>

        <div className="bg-white w-full max-w-[450px] p-10 rounded-sm shadow-md">
          <h2 className="text-xl font-normal mb-8">Đăng ký</h2>

          {error && (
            <div className="bg-[#fff9fa] text-[#ff424f] p-3 text-sm mb-4 border border-[#ffb6bb]">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="flex flex-col gap-3">
            <input
              name="username"
              type="text"
              placeholder="Tên đăng nhập"
              className="p-3 border border-gray-300 rounded-sm focus:border-gray-500 outline-none text-sm"
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              className="p-3 border border-gray-300 rounded-sm focus:border-gray-500 outline-none text-sm"
              onChange={handleChange}
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Mật khẩu"
              className="p-3 border border-gray-300 rounded-sm focus:border-gray-500 outline-none text-sm"
              onChange={handleChange}
              required
            />
            <div className="flex gap-2">
              <input
                name="firstName"
                type="text"
                placeholder="Họ"
                className="p-3 border border-gray-300 rounded-sm focus:border-gray-500 outline-none text-sm w-1/2"
                onChange={handleChange}
                required
              />
              <input
                name="lastName"
                type="text"
                placeholder="Tên"
                className="p-3 border border-gray-300 rounded-sm focus:border-gray-500 outline-none text-sm w-1/2"
                onChange={handleChange}
                required
              />
            </div>

            <button
              disabled={isLoading}
              className="bg-[#ee4d2d] text-white py-3 rounded-sm hover:bg-[#d73211] transition font-normal uppercase mt-2 shadow-sm"
            >
              {isLoading ? "ĐANG XỬ LÝ..." : "ĐĂNG KÝ"}
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-gray-400">Bạn đã có tài khoản? </span>
            <Link to="/login" className="text-[#ee4d2d] font-medium">
              Đăng nhập
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

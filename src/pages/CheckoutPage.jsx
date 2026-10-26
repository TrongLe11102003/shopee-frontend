import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api";
import Header from "../components/Header";

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedCartItemIds } = location.state || { selectedCartItemIds: [] };

  const [items, setItems] = useState([]);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedCartItemIds.length === 0) {
      navigate("/cart");
      return;
    }

    const fetchOrderPreview = async () => {
      try {
        const res = await api.get("/cart");
        // Lọc ra những sản phẩm người dùng đã chọn mua
        const selectedItems = res.data.result.filter((item) =>
          selectedCartItemIds.includes(item.id),
        );
        setItems(selectedItems);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrderPreview();
  }, [selectedCartItemIds, navigate]);

  const handlePlaceOrder = async () => {
    if (!address || !phone) {
      alert("Vui lòng nhập địa chỉ và số điện thoại nhận hàng!");
      return;
    }

    try {
      const payload = {
        cartItemIds: selectedCartItemIds,
        address: address,
        phone: phone,
        paymentMethod: "COD",
        note: "Giao giờ hành chính",
      };

      await api.post("/orders", payload);
      alert("Đặt hàng thành công!");
      navigate("/orders/history"); // Chuyển đến trang lịch sử đơn hàng
    } catch (err) {
      alert(
        err.response?.data?.message || "Đặt hàng thất bại, vui lòng thử lại",
      );
    }
  };

  const calculateSubtotal = () => {
    return items.reduce(
      (sum, item) => sum + item.productSku.price * item.quantity,
      0,
    );
  };

  if (loading)
    return <div className="text-center py-20">Đang chuẩn bị đơn hàng...</div>;

  return (
    <div className="bg-[#f5f5f5] min-h-screen pb-10">
      <Header />
      <div className="max-w-5xl mx-auto mt-6 px-4">
        {/* Địa chỉ nhận hàng */}
        <div className="bg-white p-6 shadow-sm border-t-4 border-[#ee4d2d] rounded-sm mb-4">
          <div className="flex items-center gap-2 text-[#ee4d2d] mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <h2 className="text-lg font-medium">Địa chỉ nhận hàng</h2>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Số điện thoại"
              className="border p-2 rounded-sm w-full md:w-1/3 outline-none focus:border-gray-400"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <input
              type="text"
              placeholder="Địa chỉ cụ thể (Số nhà, đường, xã/phường...)"
              className="border p-2 rounded-sm w-full md:w-2/3 outline-none focus:border-gray-400"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
        </div>

        {/* Danh sách sản phẩm */}
        <div className="bg-white shadow-sm rounded-sm overflow-hidden">
          <div className="p-4 border-b grid grid-cols-12 text-sm text-gray-500">
            <div className="col-span-7">Sản phẩm</div>
            <div className="col-span-2 text-center">Đơn giá</div>
            <div className="col-span-1 text-center">Số lượng</div>
            <div className="col-span-2 text-right">Thành tiền</div>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className="p-4 border-b grid grid-cols-12 items-center"
            >
              <div className="col-span-7 flex gap-3">
                <img
                  src={item.productSku.product?.imageUrl}
                  className="w-12 h-12 object-cover"
                  alt=""
                />
                <div>
                  <p className="text-sm line-clamp-1">
                    {item.productSku.product?.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    Loại: {item.productSku.skuCode}
                  </p>
                </div>
              </div>
              <div className="col-span-2 text-center text-sm">
                ₫{item.productSku.price.toLocaleString()}
              </div>
              <div className="col-span-1 text-center text-sm">
                {item.quantity}
              </div>
              <div className="col-span-2 text-right text-sm font-medium">
                ₫{(item.productSku.price * item.quantity).toLocaleString()}
              </div>
            </div>
          ))}

          {/* Tổng kết tiền */}
          <div className="bg-[#fffefb] p-6 border-t border-dashed border-gray-200">
            <div className="flex justify-end gap-10 mb-3 text-sm">
              <span className="text-gray-500">Tổng tiền hàng:</span>
              <span className="w-32 text-right text-gray-800">
                ₫{calculateSubtotal().toLocaleString()}
              </span>
            </div>
            <div className="flex justify-end gap-10 mb-3 text-sm">
              <span className="text-gray-500">Phí vận chuyển:</span>
              <span className="w-32 text-right text-gray-800">₫30.000</span>
            </div>
            <div className="flex justify-end gap-10 items-center">
              <span className="text-sm text-gray-500">Tổng thanh toán:</span>
              <span className="w-32 text-right text-2xl text-[#ee4d2d] font-bold">
                ₫{(calculateSubtotal() + 30000).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-end mt-6">
              <button
                onClick={handlePlaceOrder}
                className="bg-[#ee4d2d] text-white px-14 py-3 rounded-sm font-medium hover:opacity-90 transition-all shadow-sm"
              >
                Đặt hàng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

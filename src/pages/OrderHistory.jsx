import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import Header from "../components/Header";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get("/orders/history");
        setOrders(res.data.result);
      } catch (err) {
        console.error("Lỗi lấy đơn hàng:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Hàm xử lý khi nhấn vào nút "Mua lại" (Ví dụ)
  const handleRebuy = (e, order) => {
    e.stopPropagation(); // Ngăn sự kiện click nhảy vào trang chi tiết
    console.log("Mua lại đơn hàng:", order.id);
    // Logic thêm lại vào giỏ hàng có thể viết ở đây
  };

  if (loading)
    return (
      <div className="text-center py-20 text-gray-500">
        Đang tải lịch sử đơn hàng...
      </div>
    );

  return (
    <div className="bg-[#f5f5f5] min-h-screen pb-10">
      <Header />
      <div className="max-w-4xl mx-auto mt-6 px-4">
        <h2 className="text-xl font-medium mb-4 uppercase text-gray-600 border-b pb-2">
          Đơn mua của tôi
        </h2>

        {orders.length === 0 ? (
          <div className="bg-white p-20 text-center shadow-sm rounded-sm">
            <img
              src="https://deo.shopeemobile.com/shopee/shopee-pcmall-live-sg/assets/5fafbb923393a712b96488592e8f766f.png"
              alt="empty"
              className="w-24 mx-auto mb-4 opacity-80"
            />
            <p className="text-gray-500">Chưa có đơn hàng nào</p>
            <button
              onClick={() => navigate("/")}
              className="mt-4 px-10 py-2 bg-[#ee4d2d] text-white rounded-sm hover:opacity-90"
            >
              Mua sắm ngay
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order) => (
              <div
                key={order.id}
                onClick={() => navigate(`/orders/${order.id}`)} // Điều hướng đến chi tiết đơn hàng
                className="bg-white shadow-sm rounded-sm cursor-pointer hover:shadow-md transition-all border border-transparent hover:border-[#ee4d2d]/20"
              >
                {/* Header: Tên Shop & Trạng thái */}
                <div className="p-4 border-b flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">
                      {order.shop?.name || "Cửa hàng Shopee"}
                    </span>
                    <button className="bg-[#ee4d2d] text-white text-[10px] px-1 rounded-sm">
                      Chat
                    </button>
                    <div className="w-[1px] h-3 bg-gray-300 mx-1"></div>
                    <button className="text-xs text-gray-600 hover:text-black">
                      Xem Shop
                    </button>
                  </div>
                  <div className="text-[#ee4d2d] text-sm uppercase font-medium">
                    {order.status}
                  </div>
                </div>

                {/* Body: Danh sách sản phẩm (Hiển thị món đầu tiên hoặc tất cả) */}
                <div className="p-4 border-b space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.productSku.product?.imageUrl}
                        className="w-20 h-20 object-cover border"
                        alt={item.productSku.product?.name}
                      />
                      <div className="flex-1">
                        <h4 className="text-sm line-clamp-2 text-gray-800">
                          {item.productSku.product?.name}
                        </h4>
                        <p className="text-xs text-gray-400 mt-1">
                          Phân loại: {item.productSku.skuCode}
                        </p>
                        <p className="text-sm mt-1 font-medium">
                          x{item.quantity}
                        </p>
                      </div>
                      <div className="text-sm text-[#ee4d2d]">
                        ₫{item.priceAtPurchase.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer: Tổng tiền & Nút bấm */}
                <div className="p-4 bg-[#fffefb] flex flex-col items-end gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="#ee4d2d"
                        className="inline mr-1"
                      >
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                      </svg>
                      Thành tiền:
                    </span>
                    <span className="text-2xl text-[#ee4d2d] font-semibold">
                      ₫{order.finalAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => handleRebuy(e, order)}
                      className="px-8 py-2 bg-[#ee4d2d] text-white text-sm rounded-sm hover:opacity-90 min-w-[150px]"
                    >
                      Mua lại
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="px-6 py-2 border text-sm rounded-sm hover:bg-gray-50 text-gray-600 min-w-[150px]"
                    >
                      Liên hệ người bán
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import Header from "../components/Header";

const OrderDetail = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetail = async () => {
      try {
        const res = await api.get(`/orders/${orderId}`);
        setOrder(res.data.result);
      } catch (err) {
        console.error("Lỗi:", err);
        alert("Không thể tải thông tin đơn hàng");
        navigate("/orders/history");
      } finally {
        setLoading(false);
      }
    };
    fetchOrderDetail();
  }, [orderId]);

  if (loading)
    return <div className="text-center py-20">Đang tải chi tiết...</div>;

  return (
    <div className="bg-[#f5f5f5] min-h-screen pb-10">
      <Header />
      <div className="max-w-4xl mx-auto mt-6 px-4">
        {/* Thanh trạng thái & Nút quay lại */}
        <div className="flex justify-between items-center mb-4 bg-white p-4 shadow-sm">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-500 flex items-center gap-1 hover:text-[#ee4d2d]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            QUAY LẠI
          </button>
          <div className="flex gap-4 text-sm">
            <span className="text-gray-400">MÃ ĐƠN HÀNG: {order.id}</span>
            <span className="text-[#ee4d2d] font-medium uppercase border-l pl-4">
              {order.status}
            </span>
          </div>
        </div>

        {/* Địa chỉ nhận hàng */}
        <div className="bg-white p-6 shadow-sm mb-4">
          <h3 className="text-lg font-medium mb-4">Địa Chỉ Nhận Hàng</h3>
          <div className="flex flex-col gap-1 text-sm text-gray-700">
            <p className="font-bold">
              {order.user?.lastName} {order.user?.firstName}
            </p>
            <p className="text-gray-500">{order.phoneNumber}</p>
            <p className="text-gray-500">{order.shippingAddress}</p>
          </div>
        </div>

        {/* Thông tin sản phẩm */}
        <div className="bg-white shadow-sm mb-4">
          <div className="p-4 border-b flex items-center gap-2">
            <span className="font-bold">{order.shop?.name}</span>
            <button className="text-xs border px-2 py-1 rounded-sm">
              Xem Shop
            </button>
          </div>
          <div className="p-4 flex flex-col gap-6">
            {order.items?.map((item) => (
              <div key={item.id} className="flex gap-3">
                <img
                  src={item.productSku.product?.imageUrl}
                  className="w-20 h-20 object-cover border"
                  alt=""
                />
                <div className="flex-1">
                  <h4 className="text-sm line-clamp-1">
                    {item.productSku.product?.name}
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Phân loại: {item.productSku.skuCode}
                  </p>
                  <p className="text-sm mt-1">x{item.quantity}</p>
                </div>
                <div className="text-sm">
                  ₫{item.priceAtPurchase.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tổng kết tiền */}
        <div className="bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 items-end border-b pb-4 border-dashed">
            <div className="flex justify-between w-full max-w-xs text-sm text-gray-500">
              <span>Tổng tiền hàng</span>
              <span>₫{order.totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between w-full max-w-xs text-sm text-gray-500">
              <span>Phí vận chuyển</span>
              <span>₫{order.shippingFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between w-full max-w-xs items-center">
              <span className="text-sm text-gray-700">Thành tiền</span>
              <span className="text-2xl text-[#ee4d2d] font-semibold">
                ₫{order.finalAmount.toLocaleString()}
              </span>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-1 text-xs text-gray-400">
            <p>Phương thức Thanh toán: {order.paymentMethod}</p>
            <p>
              Thời gian đặt hàng: {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;

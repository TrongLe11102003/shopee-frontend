import React, { useEffect, useState } from "react";
import api from "../utils/api";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await api.get("/cart");
      setCartItems(res.data.result || []);
    } catch (err) {
      console.error("Lỗi lấy giỏ hàng:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Xử lý tăng/giảm số lượng
  const handleQuantityChange = async (item, delta) => {
    const newQty = item.quantity + delta;
    if (newQty < 1) {
      handleDelete(item.id);
      return;
    }

    try {
      // Dùng API /cart/add với delta (1 hoặc -1)
      await api.post("/cart/add", {
        productSkuId: item.productSku.id,
        quantity: delta,
      });
      fetchCart();
    } catch (err) {
      alert(err.response?.data?.message || "Lỗi cập nhật số lượng");
    }
  };

  // Xử lý xóa sản phẩm
  const handleDelete = async (cartItemId) => {
    if (window.confirm("Bạn có muốn xóa sản phẩm này khỏi giỏ hàng?")) {
      try {
        await api.delete(`/cart/${cartItemId}`);
        // Cập nhật lại danh sách chọn sau khi xóa
        setSelectedItems((prev) => prev.filter((id) => id !== cartItemId));
        fetchCart();
        // eslint-disable-next-line no-unused-vars
      } catch (err) {
        alert("Không thể xóa sản phẩm");
      }
    }
  };

  // Xử lý Checkbox
  const toggleSelect = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === cartItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cartItems.map((item) => item.id));
    }
  };

  // Tính tổng tiền chỉ cho các mục được chọn
  const calculateTotal = () => {
    return cartItems
      .filter((item) => selectedItems.includes(item.id))
      .reduce((sum, item) => sum + item.productSku.price * item.quantity, 0);
  };

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      alert("Vui lòng chọn ít nhất 1 sản phẩm để thanh toán");
      return;
    }
    // Chuyển sang trang thanh toán kèm danh sách ID đã chọn (state)
    navigate("/checkout", { state: { selectedCartItemIds: selectedItems } });
  };

  if (loading)
    return (
      <div className="text-center py-20 text-gray-500">
        Đang tải giỏ hàng...
      </div>
    );

  return (
    <div className="cart-page bg-[#f5f5f5] min-h-screen pb-24">
      <Header />
      <div className="max-w-7xl mx-auto py-6 px-4">
        <h2 className="text-xl font-medium mb-4 text-gray-800 uppercase">
          Giỏ hàng của bạn
        </h2>

        {cartItems.length > 0 ? (
          <div className="flex flex-col">
            {/* Table Header - Desktop */}
            <div className="bg-white p-4 rounded-sm shadow-sm grid grid-cols-12 text-sm text-gray-500 mb-3 items-center hidden md:grid">
              <div className="col-span-1 flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-[#ee4d2d]"
                  checked={selectedItems.length === cartItems.length}
                  onChange={handleSelectAll}
                />
              </div>
              <div className="col-span-5 text-black">Sản phẩm</div>
              <div className="col-span-2 text-center">Đơn giá</div>
              <div className="col-span-2 text-center">Số lượng</div>
              <div className="col-span-1 text-center">Số tiền</div>
              <div className="col-span-1 text-center">Thao tác</div>
            </div>

            {/* List Items */}
            <div className="flex flex-col gap-3">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-sm shadow-sm grid grid-cols-12 items-center gap-4 border-b border-gray-50 md:border-none"
                >
                  <div className="col-span-1">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#ee4d2d]"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => toggleSelect(item.id)}
                    />
                  </div>

                  <div className="col-span-11 md:col-span-5 flex gap-3">
                    <img
                      src={
                        item.productSku.product?.imageUrl ||
                        "https://via.placeholder.com/80"
                      }
                      className="w-20 h-20 object-cover border border-gray-100"
                      alt={item.productSku.product?.name}
                    />
                    <div className="flex flex-col justify-between py-1">
                      <h4 className="text-sm text-gray-800 line-clamp-2 hover:text-[#ee4d2d] cursor-pointer">
                        {item.productSku.product?.name}
                      </h4>
                      <div className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-sm border inline-block w-fit">
                        Phân loại: {item.productSku.skuCode}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-4 md:col-span-2 text-center text-sm">
                    <span className="md:hidden text-gray-400 mr-2">
                      Đơn giá:
                    </span>
                    ₫{item.productSku.price.toLocaleString()}
                  </div>

                  <div className="col-span-4 md:col-span-2 flex justify-center">
                    <div className="flex items-center border border-gray-300 rounded-sm">
                      <button
                        onClick={() => handleQuantityChange(item, -1)}
                        className="px-2 py-1 bg-white hover:bg-gray-100 transition-colors border-r"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 text-sm bg-white min-w-[40px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item, 1)}
                        className="px-2 py-1 bg-white hover:bg-gray-100 transition-colors border-l"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="col-span-3 md:col-span-1 text-center text-[#ee4d2d] text-sm font-medium">
                    ₫{(item.productSku.price * item.quantity).toLocaleString()}
                  </div>

                  <div className="col-span-1 text-center">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-gray-600 hover:text-[#ee4d2d] text-sm transition-colors"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Checkout Sticky Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-5px_15px_rgba(0,0,0,0.05)] z-40">
              <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#ee4d2d]"
                      checked={
                        selectedItems.length === cartItems.length &&
                        cartItems.length > 0
                      }
                      onChange={handleSelectAll}
                    />
                    <span className="text-sm text-gray-700">
                      Chọn tất cả ({cartItems.length})
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedItems([])}
                    className="text-sm text-gray-700 hover:text-[#ee4d2d]"
                  >
                    Bỏ chọn
                  </button>
                </div>

                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                  <div className="text-gray-700 text-sm">
                    Tổng thanh toán ({selectedItems.length} sản phẩm):
                    <span className="text-2xl text-[#ee4d2d] font-semibold ml-3">
                      ₫{calculateTotal().toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    disabled={selectedItems.length === 0}
                    className={`px-12 py-3 rounded-sm font-medium transition-all min-w-[200px] ${
                      selectedItems.length > 0
                        ? "bg-[#ee4d2d] text-white hover:bg-[#d73211] shadow-md"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    MUA HÀNG
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white p-24 text-center shadow-sm rounded-sm">
            <div className="flex justify-center mb-4 text-gray-200">
              <svg
                width="100"
                height="100"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
            <p className="text-gray-500 mb-6 text-lg">
              Giỏ hàng của bạn còn trống
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-[#ee4d2d] text-white px-12 py-3 uppercase font-medium hover:bg-[#d73211] transition-all"
            >
              Mua ngay
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;

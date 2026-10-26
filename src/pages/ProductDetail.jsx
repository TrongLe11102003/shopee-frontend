import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import Header from "../components/Header";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedSku, setSelectedSku] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        const data = res.data.result;
        setProduct(data);
        if (data?.skus?.length > 0) {
          setSelectedSku(data.skus[0]);
        }
      } catch (err) {
        console.error("Lỗi lấy chi tiết sản phẩm:", err);
        if (err.response?.status === 401) {
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    if (!selectedSku) return alert("Vui lòng chọn phân loại hàng!");

    try {
      await api.post("/cart/add", {
        productSkuId: selectedSku.id,
        quantity: quantity,
      });
      alert("Đã thêm vào giỏ hàng thành công!");
      window.location.reload();
    } catch (err) {
      if (err.response?.status === 401) navigate("/login");
    }
  };

  const handleBuyNow = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await api.post("/cart/add", {
        productSkuId: selectedSku.id,
        quantity: quantity,
      });
      navigate("/cart");
    } catch (err) {
      if (err.response?.status === 401) navigate("/login");
    }
  };

  const renderSkuAttributes = (sku) => {
    try {
      const attrs = JSON.parse(sku.attributesJson);
      return Object.values(attrs).join(" - ");
      // eslint-disable-next-line no-unused-vars
    } catch (e) {
      return sku.skuCode;
    }
  };

  if (loading)
    return (
      <div className="text-center py-20 text-gray-500">
        Đang tải sản phẩm...
      </div>
    );
  if (!product)
    return (
      <div className="text-center py-20 text-red-500">
        Sản phẩm không tồn tại!
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      <div className="max-w-7xl mx-auto p-4 mt-4">
        <div className="bg-white flex flex-col md:flex-row p-6 shadow-sm gap-8">
          <div className="w-full md:w-2/5">
            <img
              src={product.imageUrl || "https://via.placeholder.com/450"}
              alt={product.name}
              className="w-full h-auto object-cover border border-gray-100"
            />
          </div>

          <div className="w-full md:w-3/5">
            <h1 className="text-2xl font-medium text-gray-800 mb-4">
              {product.name}
            </h1>
            <div className="bg-[#fafafa] p-4 mb-6">
              <span className="text-[#ee4d2d] text-3xl font-medium">
                ₫
                {selectedSku
                  ? selectedSku.price.toLocaleString()
                  : product.price.toLocaleString()}
              </span>
            </div>

            <div className="mb-6">
              <h3 className="text-gray-500 text-sm mb-3">Phân loại hàng</h3>
              <div className="flex flex-wrap gap-3">
                {product.skus?.map((sku) => {
                  const isSelected = selectedSku?.id === sku.id;
                  return (
                    <button
                      key={sku.id}
                      onClick={() => setSelectedSku(sku)}
                      className={`px-4 py-2 border text-sm transition-all relative ${isSelected ? "border-[#ee4d2d] text-[#ee4d2d]" : "border-gray-200 text-gray-700 hover:border-[#ee4d2d]"}`}
                    >
                      {renderSkuAttributes(sku)}
                      {isSelected && (
                        <div
                          className="absolute bottom-0 right-0 w-3 h-3 bg-[#ee4d2d]"
                          style={{
                            clipPath: "polygon(100% 0, 0% 100%, 100% 100%)",
                          }}
                        ></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-6 mb-8">
              <h3 className="text-gray-500 text-sm">Số lượng</h3>
              <div className="flex items-center border border-gray-300">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1 border-r hover:bg-gray-100"
                >
                  -
                </button>
                <input
                  type="text"
                  value={quantity}
                  readOnly
                  className="w-12 text-center text-sm outline-none"
                />
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1 border-l hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <span className="text-gray-400 text-sm">
                {selectedSku?.stockQuantity || 0} sản phẩm có sẵn
              </span>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="px-6 py-3 border border-[#ee4d2d] text-[#ee4d2d] bg-[#ff572210] hover:bg-[#ff57221a] min-w-[200px]"
              >
                Thêm vào giỏ hàng
              </button>
              <button
                onClick={handleBuyNow}
                className="px-12 py-3 bg-[#ee4d2d] text-white hover:opacity-90 shadow-sm min-w-[150px]"
              >
                Mua ngay
              </button>
            </div>
          </div>
        </div>
        {/* Phần mô tả giữ nguyên... */}
      </div>
    </div>
  );
};

export default ProductDetail;

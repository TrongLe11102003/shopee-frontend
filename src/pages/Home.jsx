import React, { useEffect, useState } from "react";
import api from "../utils/api.js";
import Header from "../components/Header.jsx";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => {
        setProducts(res.data.result);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Lỗi lấy sản phẩm:", err);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = async (e, product) => {
    e.stopPropagation();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Vui lòng đăng nhập!");
      return;
    }

    if (!product.skus || product.skus.length === 0) {
      alert("Sản phẩm chưa có phân loại!");
      return;
    }

    try {
      const payload = {
        productSkuId: product.skus[0].id,
        quantity: 1,
      };

      const res = await api.post("/cart/add", payload);
      if (res.data.code === 1000) {
        alert("Đã thêm vào giỏ hàng!");
        window.location.reload();
      }
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Không thể thêm vào giỏ hàng");
    }
  };

  if (loading) return <div className="loading">Đang tải sản phẩm...</div>;

  return (
    <div
      className="home-page"
      style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}
    >
      <Header />
      <div
        className="container"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}
      >
        <h2
          className="section-title"
          style={{
            color: "#ee4d2d",
            borderBottom: "4px solid #ee4d2d",
            display: "inline-block",
            paddingBottom: "5px",
            marginBottom: "20px",
          }}
        >
          GỢI Ý HÔM NAY
        </h2>

        <div
          className="product-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
            gap: "10px",
          }}
        >
          {products.length > 0 ? (
            products.map((product) => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => navigate(`/product/${product.id}`)}
                style={{
                  backgroundColor: "#fff",
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-2px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <div
                  className="product-img-wrapper"
                  style={{
                    position: "relative",
                    width: "100%",
                    paddingTop: "100%",
                  }}
                >
                  <img
                    src={product.imageUrl || "https://via.placeholder.com/200"}
                    alt={product.name}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div className="product-info" style={{ padding: "10px" }}>
                  <h3
                    className="product-name"
                    style={{
                      fontSize: "12px",
                      height: "28px",
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      fontWeight: "normal",
                      lineHeight: "14px",
                      marginBottom: "10px",
                    }}
                  >
                    {product.name}
                  </h3>

                  <div
                    className="product-price"
                    style={{ color: "#ee4d2d", fontSize: "16px" }}
                  >
                    <span className="currency" style={{ fontSize: "12px" }}>
                      ₫
                    </span>
                    <span className="price-value">
                      {product.price.toLocaleString()}
                    </span>
                  </div>

                  <div
                    className="product-footer"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "10px",
                    }}
                  >
                    <span
                      className="sold"
                      style={{ fontSize: "10px", color: "rgba(0,0,0,0.54)" }}
                    >
                      Đã bán 0
                    </span>
                  </div>

                  <button
                    className="add-to-cart-btn"
                    onClick={(e) => handleAddToCart(e, product)}
                    style={{
                      width: "100%",
                      marginTop: "8px",
                      padding: "5px",
                      backgroundColor: "transparent",
                      border: "1px solid #ee4d2d",
                      color: "#ee4d2d",
                      fontSize: "12px",
                      borderRadius: "2px",
                    }}
                  >
                    + Thêm giỏ hàng
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>Không có sản phẩm nào để hiển thị.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;

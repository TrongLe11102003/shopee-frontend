import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import './Home.css'; // Chúng ta sẽ thêm CSS ở bước dưới

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Gọi API lấy danh sách sản phẩm từ ProductController
        api.get('/products')
            .then(res => {
                // Backend trả về ApiResponse, dữ liệu nằm trong .result
                setProducts(res.data.result);
                setLoading(false);
            })
            .catch(err => {
                console.error("Lỗi lấy sản phẩm:", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="loading">Đang tải sản phẩm...</div>;

    return (
        <div className="home-page">
            <div className="container">
                <h2 className="section-title">GỢI Ý HÔM NAY</h2>
                
                <div className="product-grid">
                    {products.length > 0 ? (
                        products.map(product => (
                            <div key={product.id} className="product-card">
                                <div className="product-img-wrapper">
                                    <img 
                                        src={product.image || 'https://via.placeholder.com/200'} 
                                        alt={product.name} 
                                    />
                                </div>
                                <div className="product-info">
                                    <h3 className="product-name">{product.name}</h3>
                                    <div className="product-price">
                                        <span className="currency">₫</span>
                                        <span className="price-value">{product.price.toLocaleString()}</span>
                                    </div>
                                    <div className="product-footer">
                                        <span className="sold">Đã bán 0</span>
                                    </div>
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
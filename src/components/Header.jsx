import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const Header = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const res = await api.get('/users/myInfo');
                    setUser(res.data.result);
                } catch (err) {
                    console.error("Token hết hạn hoặc lỗi kết nối");
                    localStorage.removeItem('token');
                    setUser(null);
                }
            }
        };
        fetchUser();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setUser(null);
        navigate('/login');
    };

    return (
        <header className="shopee-header-container">
            {/* Top Bar: Phần chứa Đăng nhập/Đăng xuất y như ảnh */}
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
                            <div className="flex gap-2 items-center cursor-pointer group relative">
                                <span className="font-medium">{user.username}</span>
                                <div className="hidden group-hover:block absolute top-full right-0 bg-white text-black p-2 shadow-md z-50">
                                    <button onClick={handleLogout} className="whitespace-nowrap">Đăng xuất</button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <Link to="/register" className="font-medium">Đăng ký</Link>
                                <span className="opacity-50">|</span>
                                <Link to="/login" className="font-medium">Đăng nhập</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Header: Logo & Search */}
            <div className="shopee-main-header py-4">
                <div className="max-w-7xl mx-auto px-4 flex items-center gap-10">
                    <Link to="/" className="text-white text-4xl font-bold">Shopee</Link>
                    <div className="flex-1 bg-white p-1 rounded-sm flex">
                        <input type="text" className="flex-1 outline-none px-2" placeholder="Shopee bao ship 0Đ - Đăng ký ngay!" />
                        <button className="bg-[#ee4d2d] px-6 py-2 rounded-sm">
                             <svg width="19" height="19" viewBox="0 0 19 19" fill="white"><path d="m18.5 17-4.4-4.4a7.6 7.6 0 1 0-1.1 1.1l4.4 4.4a.8.8 0 0 0 1.1-1.1ZM2.3 8.1a5.8 5.8 0 1 1 5.8 5.8 5.8 5.8 0 0 1-5.8-5.8Z"/></svg>
                        </button>
                    </div>
                    <div className="relative">
                        <svg width="26" height="26" viewBox="0 0 26 26" fill="white"><path d="M10 22a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm11 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM6 2v2h2l3.6 7.6-1.4 2.5a2 2 0 0 0 1.8 2.9H23v-2H12l1.1-2h7.5c.8 0 1.4-.4 1.7-1l3.6-6.5a1 1 0 0 0-1-1.5H8.2L7 2H6Z"/></svg>
                        <span className="absolute -top-2 -right-2 bg-white text-[#ee4d2d] rounded-full px-1 text-[10px] font-bold">1</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
import axios from './bootstrap';
import '../css/app.css';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

/* =======================
   ADMIN PAGES
======================= */
import AdminDashboard from '@/Pages/Admin/Dashboard';
import AdminOrders from '@/Pages/Admin/Orders/Index';
import AdminOrderShow from '@/Pages/Admin/Orders/Show';

import AdminProducts from '@/Pages/Admin/Products/Index';
import AdminProductCreate from '@/Pages/Admin/Products/Create';
import AdminProductEdit from '@/Pages/Admin/Products/Edit';

/* =======================
   USER ORDER PAGES
======================= */
import OrdersIndex from '@/Pages/Orders/Index';
import OrderShow from '@/Pages/Orders/Show';

/* =======================
   STORE PAGES
======================= */
import StoreHome from '@/Pages/Store/Index';
import Cart from '@/Pages/Store/Cart';
import Checkout from '@/Pages/Store/Checkout';

/* =======================
   AUTH PAGES
======================= */
import Login from '@/Pages/Auth/Login';
import Register from '@/Pages/Auth/Register';

/* =======================
   OTHER
======================= */
import Track from '@/Pages/Orders/Track';
import { CartProvider } from '@/Context/CartContext';
import AdminRoute from '@/Routes/AdminRoute';

/* =======================
   AXIOS TOKEN SETUP
======================= */
const token = localStorage.getItem('token');
if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

const el = document.getElementById('app');

ReactDOM.createRoot(el).render(
    <BrowserRouter>
        <CartProvider>
            <Routes>
                {/* =======================
                   STORE
                ======================= */}
                <Route path="/" element={<StoreHome />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />

                {/* =======================
                   AUTH
                ======================= */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* =======================
                   USER ORDERS
                ======================= */}
                <Route path="/orders" element={<OrdersIndex />} />
                <Route path="/orders/:id" element={<OrderShow />} />

                {/* =======================
                   ADMIN (PROTECTED)
                ======================= */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <AdminRoute>
                            <AdminDashboard />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/orders"
                    element={
                        <AdminRoute>
                            <AdminOrders />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/orders/:orderId"
                    element={
                        <AdminRoute>
                            <AdminOrderShow />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/products"
                    element={
                        <AdminRoute>
                            <AdminProducts />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/products/create"
                    element={
                        <AdminRoute>
                            <AdminProductCreate />
                        </AdminRoute>
                    }
                />

                <Route
                    path="/admin/products/:id/edit"
                    element={
                        <AdminRoute>
                            <AdminProductEdit />
                        </AdminRoute>
                    }
                />

                {/* =======================
                   PUBLIC
                ======================= */}
                <Route path="/track/:tracking" element={<Track />} />
            </Routes>
        </CartProvider>
    </BrowserRouter>
);

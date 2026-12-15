import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import {
  fetchAllOrders,
  createNewOrder,
  updateOrderStatus,
  subscribeToRealtimeOrders
} from './api/supabaseClient';

import HomePage from './pages/client/HomePage';
import PesanPage from './pages/client/PesanPage';
import PesananSayaPage from './pages/client/PesananSayaPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminProtectedRoute from './components/AdminProtectedRoute';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

import OrderTrackerModal from './components/OrderTrackerModal';

export default function App() {
  const [orders, setOrders] = useState([]);
  const [inspectedOrderCode, setInspectedOrderCode] = useState(null);

  useEffect(() => {
    fetchAllOrders().then(setOrders);
    const unsubscribe = subscribeToRealtimeOrders(() => {
      fetchAllOrders().then(setOrders);
    });
    return () => unsubscribe();
  }, []);

  const handleCreateOrder = async (payload) => {
    const created = await createNewOrder(payload);
    const latest = await fetchAllOrders();
    setOrders(latest);
    return created;
  };

  const handleUpdateStatus = async (orderCode, newStatus) => {
    await updateOrderStatus(orderCode, newStatus, null);
    const latest = await fetchAllOrders();
    setOrders(latest);
  };

  const handleTogglePayment = async (orderCode, newPaymentStatus) => {
    await updateOrderStatus(orderCode, null, newPaymentStatus);
    const latest = await fetchAllOrders();
    setOrders(latest);
  };

  const inspectedOrder = inspectedOrderCode
    ? orders.find(
        (o) => o.order_code.toUpperCase() === inspectedOrderCode.toUpperCase()
      )
    : null;

  return (
    <>
      <Routes>
        {/* ROUTE SISI PELANGGAN (CLIENT SIDE) */}
        <Route
          path="/"
          element={
            <HomePage
              orders={orders}
              onInspectOrder={(code) => setInspectedOrderCode(code)}
            />
          }
        />
        <Route
          path="/pesan"
          element={<PesanPage onCreateOrder={handleCreateOrder} />}
        />
        <Route
          path="/pesanan-saya"
          element={
            <PesananSayaPage
              orders={orders}
              onInspectOrder={(code) => setInspectedOrderCode(code)}
            />
          }
        />

        {/* ROUTE AUTENTIKASI PELANGGAN */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* ROUTE SISI ADMIN (TERISOLASI & TERPROTEKSI) */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminDashboardPage
                orders={orders}
                onCreateOrder={handleCreateOrder}
                onUpdateStatus={handleUpdateStatus}
                onTogglePayment={handleTogglePayment}
                onInspectOrder={(code) => setInspectedOrderCode(code)}
              />
            </AdminProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {inspectedOrder && (
        <OrderTrackerModal
          order={inspectedOrder}
          onClose={() => setInspectedOrderCode(null)}
        />
      )}
    </>
  );
}
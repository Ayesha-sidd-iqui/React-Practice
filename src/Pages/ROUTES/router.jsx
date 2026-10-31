import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import AdminLayout from '../Admin/AdminLayout';
import AdminDashboard from '../Admin/AdminDashboard';
import AdminUsers from '../Admin/AdminUsers';
import ManageProducts from '../Admin/ManageProducts';
import ActivityLogs from '../Admin/ActivityLogs/Activity';
import CustomerQueries from '../Admin/Quries';
import Categories from '../Admin/Category';
import AddProduct from '../Admin/AddProducts/AddProduct';

const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="categories" element={<Categories />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="products" element={<ManageProducts />} />
        <Route path="logs" element={<ActivityLogs />} />
        <Route path="queries" element={<CustomerQueries />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;
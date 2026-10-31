import React from 'react';
import { Outlet } from 'react-router-dom';
import './Admin.css';
import AdminHeader from '../../Components/ADMIN/Admin-Header/Admin-header';
import AdminSidebar from '../../Components/ADMIN/Admin-Sidebar/Admin-Sidebar';

const AdminLayout = () => {
  return (
    <div className="layout">
      <AdminSidebar />
      <div className="main-content">
        <AdminHeader />
        <div className="admin-pages">
          <Outlet /> 
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
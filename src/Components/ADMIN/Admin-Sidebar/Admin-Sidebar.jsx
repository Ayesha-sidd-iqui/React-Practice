import React from 'react';
import { Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Admin-Sidebar.css';

const AdminSidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">Admin Side</h2>

      <nav className="sidebar-nav">
        <Link to="/admin/dashboard" className="sidebar-link">
          <i className="fa-solid fa-chart-line"></i>
          <span>Dashboard</span>
        </Link>

        <Link to="/admin/logs" className="sidebar-link">
          <i className="fa-solid fa-clock-rotate-left"></i>
          <span>Activity Logs (Owner)</span>
        </Link>

        <Link to="/admin/categories" className="sidebar-link">
          <i className="fa-solid fa-layer-group"></i>
          <span>Categories</span>
        </Link>

        <Link to="/admin/add-product" className="sidebar-link">
          <i className="fa-solid fa-circle-plus"></i>
          <span>Add Product</span>
        </Link>

        <Link to="/admin/products" className="sidebar-link">
          <i className="fa-solid fa-bag-shopping"></i>
          <span>Manage Products</span>
        </Link>

        {/* Yahan se typo '=' hata diya gaya hai */}
        <Link to="/admin/queries" className="sidebar-link">
          <i className="fa-solid fa-comments"></i>
          <span>Customer Queries</span>
        </Link>

        <Link to="/admin/users" className="sidebar-link">
          <i className="fa-solid fa-users"></i>
          <span>Users</span>
        </Link>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
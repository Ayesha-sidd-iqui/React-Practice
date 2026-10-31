import React from 'react';
import { Layout, Input, Dropdown, Avatar, Space } from 'antd';
import { UserOutlined, LogoutOutlined, SearchOutlined } from '@ant-design/icons';
import './Admin-header.css'; // Alag CSS file import

const { Header } = Layout;

const AdminHeader = () => {
  const items = [
    { key: 'logout', label: 'Logout', icon: <LogoutOutlined />, danger: true }
  ];

  return (
    <Header className="admin-header">
  
      <Input 
        placeholder="Search..." 
        prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} 
        className="header-search" 
      />
      <Dropdown menu={{ items }} trigger={['click']}>
        <Space className="admin-profile">
          <Avatar icon={<UserOutlined />} className="admin-avatar" />
          <span>Super Admin</span>
        </Space>
      </Dropdown>
    </Header>
  );
};

export default AdminHeader;
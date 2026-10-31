import React, { useState } from 'react';
import { Card, Table, Tag, Button, Space, message } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

const AdminUsers = () => {
  const [users, setUsers] = useState([
    { key: '1', name: 'Ahmad Ali', email: 'ahmad@example.com', role: 'Super Admin' },
    { key: '2', name: 'John Doe', email: 'john@example.com', role: 'Sub-Admin' },
    { key: '3', name: 'Sara Khan', email: 'sara@example.com', role: 'Customer' },
    { key: '4', name: 'Ali Raza', email: 'ali@example.com', role: 'Customer' },
  ]);

  const handleDelete = (key) => {
    setUsers(users.filter(user => user.key !== key));
    message.success('User removed!');
  };

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { 
      title: 'Role', 
      dataIndex: 'role', 
      key: 'role',
      render: (role) => <Tag color={role === 'Super Admin' ? 'gold' : 'blue'}>{role}</Tag> 
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => record.role !== 'Super Admin' && (
        <Button 
          type="text" 
          icon={<DeleteOutlined style={{ color: 'red' }} />} 
          onClick={() => handleDelete(record.key)} 
        />
      ),
    },
  ];

  return (
    <div style={{ padding: '12px' }}>
      <h2>Users Management</h2>
      <Card>
        <Table dataSource={users} columns={columns} pagination={{ pageSize: 5 }} />
      </Card>
    </div>
  );
};

export default AdminUsers;
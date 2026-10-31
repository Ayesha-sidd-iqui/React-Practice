import React from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Typography } from 'antd';
import {
  DollarOutlined,
  ShoppingOutlined,
  ShoppingCartOutlined,
  TeamOutlined,
  ArrowUpOutlined,
} from '@ant-design/icons';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const { Title } = Typography;

const salesData = [
  { name: 'Mon', sales: 1200 },
  { name: 'Tue', sales: 2100 },
  { name: 'Wed', sales: 1800 },
  { name: 'Thu', sales: 2700 },
  { name: 'Fri', sales: 3200 },
  { name: 'Sat', sales: 4500 },
  { name: 'Sun', sales: 3900 },
];

const categoryData = [
  { category: 'Accessories', count: 18 },
  { category: 'Electronics', count: 12 },
  { category: 'Clothing', count: 10 },
  { category: 'Home', count: 8 },
];

const AdminDashboard = () => {
  const recentProductsColumns = [
    {
      title: 'Product Title',
      dataIndex: 'title',
      key: 'title',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (cat) => <Tag color="default">{cat}</Tag>,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price.toFixed(2)}`,
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
    },
    {
      title: 'Added By',
      dataIndex: 'addedBy',
      key: 'addedBy',
      render: (admin) => <Tag color="cyan">{admin}</Tag>,
    },
  ];

  const recentProductsData = [
    {
      key: '1',
      title: 'Classic Leather Handbag',
      category: 'Accessories',
      price: 89.99,
      stock: 45,
      addedBy: 'Super Admin',
    },
    {
      key: '2',
      title: 'Minimalist Gold Watch',
      category: 'Accessories',
      price: 129.99,
      stock: 20,
      addedBy: 'Sub-Admin John',
    },
    {
      key: '3',
      title: 'Wireless Over-Ear Headphones',
      category: 'Electronics',
      price: 159.99,
      stock: 15,
      addedBy: 'Super Admin',
    },
  ];

  return (
    <div style={{ padding: '12px' }}>
      {/* Page Title */}
      <div style={{ marginBottom: '24px' }}>
        <Title level={3} style={{ margin: 0, color: '#333' }}>Dashboard Overview</Title>
        <p style={{ color: '#888', margin: '4px 0 0 0' }}>Welcome back! Here is a summary of your store activity and graphics.</p>
      </div>

      
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderRadius: '10px' }}>
            <Statistic
              title="Total Revenue"
              value={12450.80}
              precision={2}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#3f8600', fontWeight: 'bold' }}
            />
            <span style={{ fontSize: '12px', color: '#52c41a' }}>
              <ArrowUpOutlined /> 12% increase this week
            </span>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderRadius: '10px' }}>
            <Statistic
              title="Total Products"
              value={48}
              prefix={<ShoppingOutlined />}
              valueStyle={{ fontWeight: 'bold', color: '#333' }}
            />
            <span style={{ fontSize: '12px', color: '#888' }}>Active in store catalog</span>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderRadius: '10px' }}>
            <Statistic
              title="Pending Orders"
              value={12}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ fontWeight: 'bold', color: '#faad14' }}
            />
            <span style={{ fontSize: '12px', color: '#faad14' }}>Requires fulfillment</span>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderRadius: '10px' }}>
            <Statistic
              title="Active Admins"
              value={3}
              prefix={<TeamOutlined />}
              valueStyle={{ fontWeight: 'bold', color: '#1890ff' }}
            />
            <span style={{ fontSize: '12px', color: '#888' }}>You + 2 Sub-Admins</span>
          </Card>
        </Col>
      </Row>

      {/* Graphics & Charts Section */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} lg={14}>
          <Card 
            title="Weekly Sales Overview" 
            variant="borderless" 
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderRadius: '10px' }}
          >
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#d4b293" strokeWidth={3} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={10}>
          <Card 
                title="Products by Category" 
                variant="borderless" 
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderRadius: '10px' }}
          >
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="category" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#d4b293" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Recent Products Table */}
      <Card 
        title="Recently Added Products" 
        variant="borderless" 
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderRadius: '10px' }}
      >
        <Table 
          dataSource={recentProductsData} 
          columns={recentProductsColumns} 
          pagination={false} 
        />
      </Card>
    </div>
  );
};

export default AdminDashboard;
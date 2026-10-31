import React, { useState } from 'react';
import { Table, Card, Button, Space, Tag, message, Modal, Form, Input, InputNumber, Select } from 'antd';
import { EditOutlined, DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';

const ManageProducts = () => {
  // Sample products data
  const [products, setProducts] = useState([
    {
      key: '1',
      title: 'Classic Leather Handbag',
      category: 'Bags',
      price: 89.99,
      stock: 45,
    },
    {
      key: '2',
      title: 'Minimalist Gold Watch',
      category: 'Accessories',
      price: 129.99,
      stock: 20,
    },
    {
      key: '3',
      title: 'White Sneakers',
      category: 'Shoes',
      price: 70.00,
      stock: 30,
    },
  ]);

  // Modal and Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form] = Form.useForm();

  // Category Color Mapper
  const getCategoryTag = (category) => {
    const colors = {
      Bags: { bg: '#e6f7ff', text: '#1890ff', border: '#91d5ff' },
      Accessories: { bg: '#f6ffed', text: '#52c41a', border: '#b7eb8f' },
      Shoes: { bg: '#fff7e6', text: '#fa8c16', border: '#ffd591' },
    };
    const style = colors[category] || { bg: '#f5f5f5', text: '#595959', border: '#d9d9d9' };

    return (
      <Tag 
        style={{
          backgroundColor: style.bg,
          color: style.text,
          borderColor: style.border,
          borderRadius: '6px',
          padding: '2px 10px',
          fontWeight: 600
        }}
      >
        {category}
      </Tag>
    );
  };

  // Delete product function
  const handleDelete = (key) => {
    setProducts(products.filter(item => item.key !== key));
    message.success('Product successfully delete ho gaya hai!');
  };

  // Open Edit Modal
  const handleEditClick = (record) => {
    setEditingProduct(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  // Handle Edit Form Submission
  const handleUpdateProduct = (values) => {
    setProducts(
      products.map(item => 
        item.key === editingProduct.key ? { ...item, ...values } : item
      )
    );
    message.success('Product successfully update ho gaya hai!');
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const columns = [
    {
      title: 'Product Title',
      dataIndex: 'title',
      key: 'title',
      render: (text) => (
        <span style={{ fontWeight: 600, color: '#262626' }}>{text}</span>
      ),
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (cat) => getCategoryTag(cat),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => (
        <span style={{ color: '#096dd9', fontWeight: 700 }}>
          ${price.toFixed(2)}
        </span>
      ),
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
      render: (stock) => (
        <span style={{
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 600,
          background: stock < 25 ? '#fff2f0' : '#e6f7ff',
          color: stock < 25 ? '#ff4d4f' : '#1890ff',
          border: `1px solid ${stock < 25 ? '#ffccc7' : '#91d5ff'}`
        }}>
          {stock} in stock
        </span>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="small">
          <Button 
            type="text" 
            icon={<EditOutlined style={{ color: '#1890ff' }} />} 
            onClick={() => handleEditClick(record)}
            style={{
              borderRadius: '6px',
              backgroundColor: '#e6f7ff',
              border: '1px solid #91d5ff'
            }}
          />
          <Button 
            type="text" 
            icon={<DeleteOutlined style={{ color: '#ff4d4f' }} />} 
            onClick={() => handleDelete(record.key)}
            style={{
              borderRadius: '6px',
              backgroundColor: '#fff2f0',
              border: '1px solid #ffccc7'
            }}
          />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ 
      maxWidth: '1000px', 
      margin: '20px auto', 
      padding: '24px',
      background: '#f8fafc',
      borderRadius: '16px',
      border: '1px solid #e2e8f0'
    }}>
      {/* Header Section */}
      <div style={{ 
        marginBottom: '24px', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px',
        paddingBottom: '16px',
        borderBottom: '2px solid #e2e8f0'
      }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '10px',
          background: '#e6f7ff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid #91d5ff'
        }}>
          <ShoppingOutlined style={{ fontSize: '20px', color: '#1890ff' }} />
        </div>
        <div>
          <h2 style={{ margin: 0, color: '#1e293b', fontSize: '20px', fontWeight: 700 }}>
            Manage Products
          </h2>
          <p style={{ color: '#64748b', margin: '2px 0 0 0', fontSize: '13px' }}>
            Yahan aap apne sabhi products ko dekh, edit ya delete kar sakte hain.
          </p>
        </div>
      </div>

      {/* Main Table Card */}
      <Card 
        variant="borderless" 
        style={{ 
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)', 
          borderRadius: '12px',
          background: '#ffffff',
          border: '1px solid #edf2f7',
          overflow: 'hidden'
        }}
       styles={{ body: { padding: 0 } }}
      >
        <Table 
          dataSource={products} 
          columns={columns} 
          pagination={{ pageSize: 5 }}
          style={{ borderRadius: '12px' }}
        />
      </Card>

      {/* Edit Product Modal */}
      <Modal
        title={
          <span style={{ fontWeight: 700, color: '#1e293b' }}>
            Edit Product
          </span>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
        okText="Save Changes"
        okButtonProps={{ style: { borderRadius: '6px', backgroundColor: '#1890ff' } }}
        cancelButtonProps={{ style: { borderRadius: '6px' } }}
        style={{ borderRadius: '12px' }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleUpdateProduct}
          style={{ marginTop: '16px' }}
        >
          <Form.Item
            name="title"
            label={<span style={{ fontWeight: 600 }}>Product Title</span>}
            rules={[{ required: true, message: 'Please input the product title!' }]}
          >
            <Input style={{ borderRadius: '6px' }} />
          </Form.Item>

          <Form.Item
            name="category"
            label={<span style={{ fontWeight: 600 }}>Category</span>}
            rules={[{ required: true, message: 'Please select a category!' }]}
          >
            <Select
              style={{ borderRadius: '6px' }}
              options={[
                { value: 'Bags', label: 'Bags' },
                { value: 'Accessories', label: 'Accessories' },
                { value: 'Shoes', label: 'Shoes' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="price"
            label={<span style={{ fontWeight: 600 }}>Price ($)</span>}
            rules={[{ required: true, message: 'Please input the price!' }]}
          >
            <InputNumber style={{ width: '100%', borderRadius: '6px' }} min={0} step={0.01} />
          </Form.Item>

          <Form.Item
            name="stock"
            label={<span style={{ fontWeight: 600 }}>Stock</span>}
            rules={[{ required: true, message: 'Please input the stock quantity!' }]}
          >
            <InputNumber style={{ width: '100%', borderRadius: '6px' }} min={0} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageProducts;
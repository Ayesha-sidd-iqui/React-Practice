import React from 'react';
import { Card, Form, Input, Button, Select, InputNumber, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './Addproduct.css';

const { TextArea } = Input;
const { Option } = Select;

const AddProduct = () => {
  const navigate = useNavigate();

  const AddToCart = (values) => {
    const ProductData = JSON.parse(localStorage.getItem('Products')) || [];

    ProductData.push({
      id: Math.random(),
      img: values.image,
      title: values.title,
      newPrice: values.price,
      oldPrice: values.price + 20,
    });

    localStorage.setItem('Products', JSON.stringify(ProductData));

    message.success('Product Added Successfully');
    navigate('/home');
  };

  return (
    <div className="wrap">
      <Card
        className="card"
        title={<span className="title">Add New Product</span>}
      >
        <Form layout="vertical" onFinish={AddToCart}>
          <div className="row">
            <Form.Item name="title" label="Product Name"
              rules={[{ required: true, message: 'Enter name' }]} className="f2">
              <Input placeholder="e.g Classic Leather Handbag" />
            </Form.Item>

            <Form.Item name="category" label="Category" className="f1">
              <Select placeholder="Select category">
                <Option value="Men">Men</Option>
                <Option value="Women">Women</Option>
                <Option value="Accessories">Accessories</Option>
                <Option value="Shoes">Shoes</Option>
                <Option value="Bags">Bags</Option>
              </Select>
            </Form.Item>
          </div>

          <div className="row">
            <Form.Item name="price" label="Price ($)" rules={[{ required: true, message: 'Enter price' }]} className="f1">
              <InputNumber placeholder="89.99" className="full" min={0} />
            </Form.Item>

            <Form.Item name="stock" label="Stock Quantity" rules={[{ required: true, message: 'Enter stock' }]} className="f1">
              <InputNumber placeholder="50" className="full" min={0} />
            </Form.Item>
          </div>

          <Form.Item name="image" label="Image URL" rules={[{ required: true, message: 'Enter image URL' }]}>
            <Input placeholder="https://example.com/product.jpg" />
          </Form.Item>

          <Form.Item name="description" label="Description">
            <TextArea rows={3} placeholder="Enter product details, materials, etc..." />
          </Form.Item>

          <Form.Item className="last">
            <Button type="primary" htmlType="submit" icon={<PlusOutlined />} block className="btn">
              Publish Product to Store
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default AddProduct;
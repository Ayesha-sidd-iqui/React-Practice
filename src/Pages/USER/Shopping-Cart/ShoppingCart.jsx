import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Input, Button, Form, Radio, Select, Modal, message } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, HomeOutlined, EnvironmentOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import './ShoppingCart.css';
import PrimaryBtn from '../../../Components/UI/Primary-btn/PrimaryBtn';



export default function CartPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();


  const items = JSON.parse(localStorage.getItem('Cart-Items')) || [];
  const shipping = Form.useWatch('shipping', form) || 'standard';

 
  let subtotal = 0;
  items.forEach((item) => {
    subtotal = subtotal + Number(item.newPrice);
  });
  const shippingCost = shipping === 'express' ? 250 : 150;
  const total = subtotal + shippingCost;

  const clearCart = () => {
    localStorage.removeItem('Cart-Items');
    window.location.reload();
  };

  const placeOrder = (values) => {
    if (items.length === 0) {
      message.error('Cart khali hai');
      return;
    }
    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

    Modal.success({
      title: 'Order ho gaya!',
      centered: true,
      content: (
        <div>
          <p>Order ID: <b>{orderId}</b></p>
          <p>Naam: <b>{values.fullName}</b></p>
          <p>Total: <b>{total.toFixed(2)}</b></p>
        </div>
      ),
      onOk: () => {
        localStorage.removeItem('Cart-Items');
        navigate('/complete-order');
      },
    });
  };

  return (
    <div className="cart-page">
      <div className="cart-container">

        <div className="cart-page-top">
          <div className="cart-page-icon"><ShoppingCartOutlined /></div>
          <div>
            <h2>Checkout</h2>
            <p>Kindly check your order and payments</p>
          </div>
        </div>

        <Row gutter={30}>

         
          <Col xs={24} lg={14}>
            <div className="cart-box">
              <div className="cart-box-top">
                <h3>Cart Items ({items.length})</h3>
                {items.length > 0 && <Button danger onClick={clearCart}>Clear Cart</Button>}
              </div>

              {items.length === 0 && <p className="cart-empty">Cart khali hai</p>}

              {items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img className="cart-item-img" src={item.img} alt={item.title} />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.title}</p>
                    <p className="cart-price">${item.newPrice}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-box cart-summary">
              <h3>Order Summary</h3>
              <div className="cart-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="cart-row"><span>Delivery</span><span>{shippingCost}</span></div>
              <div className="cart-row cart-total"><span>Total</span><span>{total.toFixed(2)}</span></div>
            </div>
          </Col>

          {/* RIGHT: form */}
          <Col xs={24} lg={10}>
            <Form
              form={form}
              layout="vertical"
              onFinish={placeOrder}
              initialValues={{ country: 'Pakistan', shipping: 'standard', payment: 'cod' }}
            >
              <div className="cart-box">
                <h3>Customer Details</h3>

                <Form.Item label="Full Name" name="fullName" rules={[{ required: true, message: 'Enter your name' }]}>
                  <Input prefix={<UserOutlined />} />
                </Form.Item>

                <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Enter your Email' }, { type: 'email', message: 'Enter valid Email' }]}>
                  <Input prefix={<MailOutlined />} />
                </Form.Item>

                <Form.Item label="Phone" name="phone" rules={[{ required: true, message: 'Enter your Phone number' }]}>
                  <Input prefix={<PhoneOutlined />} />
                </Form.Item>

                <Form.Item label="Address" name="address" rules={[{ required: true, message: 'Enter your Address' }]}>
                  <Input prefix={<HomeOutlined />} />
                </Form.Item>

                <Form.Item label="City" name="city" rules={[{ required: true, message: 'Enter your City' }]}>
                  <Input prefix={<EnvironmentOutlined />} />
                </Form.Item>

                <Form.Item label="Country" name="country">
                  <Select>
                    <Select.Option value="Pakistan">Pakistan</Select.Option>
                    <Select.Option value="UAE">UAE</Select.Option>
                    <Select.Option value="UK">UK</Select.Option>
                    <Select.Option value="USA">USA</Select.Option>
                  </Select>
                </Form.Item>

                <Form.Item label="Shipping" name="shipping">
                  <Radio.Group>
                    <Radio value="standard">Standard (150)</Radio>
                    <Radio value="express">Express (250)</Radio>
                  </Radio.Group>
                </Form.Item>

                <Form.Item label="Payment" name="payment">
                  <Radio.Group>
                    <Radio value="cod">Cash on Delivery</Radio>
                    <Radio value="online">Card</Radio>
                  </Radio.Group>
                </Form.Item>
                <PrimaryBtn name={"Place Order"} style={{width:"100%",borderRadius: "8px"}}/>

                
              </div>
            </Form>
          </Col>

        </Row>
      </div>
    </div>
  );
}
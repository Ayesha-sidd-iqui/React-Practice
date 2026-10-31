import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import loginImg from "../../../assets/login.jpg";
const Login = () => {
  const navigation = useNavigate();


  const handleLogin= (values) => {

  const savedUsers = JSON.parse(localStorage.getItem("User-Login")) || [];

  const savedUser = savedUsers.find((user) => user.email === values.email);

  if (!savedUser || savedUser.password !== values.password) {
    message.error("Wrong Email or Password");
    return;
  }

  const Token = Math.random();

  localStorage.setItem("Token", JSON.stringify(Token));

  message.success("Login successfully");
  navigation("/home");
};



  return (
    <div className="loginn">
      <div className="login-img">
        <img src={loginImg} alt="Secure Login" />
      </div>

      <div className="login-content">
        <h2>Welcome Back</h2>
        <p className="login-title">
          Enter your email and password to access your account.
        </p>

        <Form onFinish={handleLogin}
          layout="vertical" >
          
         
        
          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please enter your password" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" >
              Log In
            </Button>
          </Form.Item>
        </Form>

        <p className="signup">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
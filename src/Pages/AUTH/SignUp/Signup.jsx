import React from "react";
import "./Signup.css";
import loginImg from "../../../assets/login.jpg";
import { Link, useNavigate } from "react-router-dom";
import { Form, Input, Button, message } from "antd";
const Signup = () => {

const navigation = useNavigate();

const handelSignup = (values) => {

  const savedUsers = JSON.parse(localStorage.getItem("User-Login")) || [];

  const emailExists = savedUsers.find((user) => user.email === values.email);

  if (emailExists) {
    message.error("Email already exists");
    return;
  }

  savedUsers.push(values);

  localStorage.setItem("User-Login", JSON.stringify(savedUsers));

  message.success("Sign Up successfully");
  navigation("/");
};
  return (
    <div className="signup">
      <div className="signup-img">
        <img src={loginImg} alt="Luxury Aesthetic" />
      </div>

      <div className="signup-content">
        <h2>Create Account</h2>
        <p>Join our luxury store and experience elegance.</p>

        <Form layout="vertical"  onFinish={handelSignup}>
         
          <Form.Item
            label="Full Name"
            name="fullName"
            rules={[
              { required: true, message: "Please enter your full name!" }
            ]}
          >
            <Input placeholder="Enter your full name" />
          </Form.Item>

          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              { required: true, message: "Please enter your email address!" },
              { type: "email", message: "Please enter a valid email address!" },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please enter your password!" },
              { min: 6, message: "Password must be at least 6 characters!" },
            ]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

         
          <Form.Item
            label="Confirm Password"
            name="confirmPassword"
           
            rules={[{ required: true, message: "Please confirm your password!" }]}>
            <Input.Password placeholder="Confirm your password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Sign Up
            </Button>
          </Form.Item>
        </Form>

        <p className="login-link">
          Already have an account? <Link to="/">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

import React from "react";
import { Form, Input, Button } from "antd";
import ContactImg from "../../../assets/contact.jpg";
import "./contact.css";

export default function ContactUsPage() {
  // const{}=coustomerquery;
  const onFinish = (values) => {
    console.log("Form Values:", values);
  };

  return (
    <div className="contact-wrap">
      <div className="contact-box">
    
        <div className="contact-left">
          <h2>Get In Touch</h2>
          <p>Have questions or need assistance? Fill out the form below.</p>

          <Form layout="vertical" onFinish={onFinish}>
            <div className="form-row">
              <Form.Item name="name" rules={[{ required: true, message: " Name Required" }]}>
                <Input placeholder="Your Name"  className="custom-input" />
              </Form.Item>
              <Form.Item name="email" rules={[{ required: true, message: " EmailRequired" }]}>
                <Input placeholder="Your E-mail" className="custom-input" />
              </Form.Item>
            </div>

            <Form.Item name="subject" rules={[{ required: true, message: " Problem Statement" }]}>
              <Input placeholder="Subject"  className="custom-input" />
            </Form.Item>

            <Form.Item name="message" rules={[{ required: true, message: " Message Required" }]}>
              <Input.TextArea placeholder="Type Your Message" rows={4} className="custom-input" />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" size="large" className="submit-btn">
                Send Mail
              </Button>
            </Form.Item>
          </Form>
        </div>

        <div className="contact-right">
          <img src={ContactImg} alt="contact" />
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { Row, Col, Typography, Form, Input, Button, Card } from 'antd';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

export default function FAQPage() {
  const onFinish = (values) => {
    console.log('Form Submitted Values:', values);
  };

  return (
    <>
      {/* Importing Google Font 'Poppins' */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');
          body {
            font-family: 'Poppins', sans-serif ;
          }
        `}
      </style>

     

      
      {/* Main Container with Cream / Skin Tone Theme */}
      <div style={{ 
        padding: '50px 20px', 
        maxWidth: '1100px', 
        margin: '0 auto', 
        backgroundColor: '#fdfbf7', 
        minHeight: '80vh'
      }}>
        
        

        <Row gutter={[40, 40]}>
          
          {/* LEFT COLUMN: General Information / FAQs with Official Text */}
          <Col xs={24} md={14}>
            <Title level={3} style={{ marginBottom: '30px', color: '#2c221e', fontWeight: '700' }}>
              General Information
            </Title>

            <div style={{ marginBottom: '25px' }}>
              <Title level={5} style={{ color: '#020202', fontWeight: '500',textAlign: 'justify' }}>
                How do I track the status of my order?
              </Title>
              <Paragraph style={{ color: '#7a6a5d', lineHeight: '1.6' }}>
                You can easily track your order by logging into your account and visiting the order history section. Alternatively, you can click the tracking link provided in your shipping confirmation email.
              </Paragraph>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <Title level={5} style={{ color: '#020202', fontWeight: '500' ,textAlign: 'justify'}}>
                What are your standard shipping times?
              </Title>
              <Paragraph style={{ color: '#7a6a5d', lineHeight: '1.6' }}>
                Standard domestic shipments typically take between 3 to 5 business days to arrive. International shipping may take anywhere from 7 to 14 business days depending on customs clearance.
              </Paragraph>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <Title level={5} style={{ color: '#020202', fontWeight: '500' }}>
                Can I return or exchange an item if it doesn't fit?
              </Title>
              <Paragraph style={{ color: '#7a6a5d', lineHeight: '1.6',textAlign: 'justify' }}>
                Yes, we offer a hassle-free 30-day return and exchange policy. Items must be unworn, unwashed, and in their original packaging with all tags attached to qualify.
              </Paragraph>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <Title level={5} style={{ color: '#020202', fontWeight: '500' }}>
                What payment methods do you accept at checkout?
              </Title>
              <Paragraph style={{ color:'#7a6a5d' , lineHeight: '1.6',textAlign: 'justify' }}>
                We accept all major credit and debit cards (Visa, MasterCard, American Express), PayPal, and secure digital wallet options like Apple Pay and Google Pay.
              </Paragraph>
            </div>
          </Col>

          {/* RIGHT COLUMN: Ask a Question Form */}
          <Col xs={24} md={10}>
            <Card 
              variant="borderless" 
              style={{ 
                backgroundColor: '#f5efe6', 
                padding: '10px',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
              }}
            >
              <Title level={3} style={{ marginBottom: '25px', color: '#2c221e', fontWeight: '600' ,textAlign: 'justify'}}>
                Ask a Question
              </Title>

              <Form layout="vertical" onFinish={onFinish}>
                
                <Form.Item name="name" rules={[{ required: true, message: 'Please enter your name!' }]}>
                  <Input 
                    placeholder="Your Name*" 
                    size="large" 
                    style={{ borderRadius: '6px', backgroundColor: '#fff', borderColor: '#e6dec5' }} 
                  />
                </Form.Item>

                <Form.Item name="subject" rules={[{ required: true, message: 'Please enter a subject!' }]}>
                  <Input 
                    placeholder="Subject*" 
                    size="large" 
                    style={{ borderRadius: '6px', backgroundColor: '#fff', borderColor: '#e6dec5' }} 
                  />
                </Form.Item>

                <Form.Item name="message" rules={[{ required: true, message: 'Please type your message!' }]}>
                  <TextArea 
                    placeholder="Type Your Message*" 
                    rows={5} 
                    style={{ borderRadius: '6px', backgroundColor: '#fff', borderColor: '#e6dec5' }} 
                  />
                </Form.Item>

                <Form.Item>
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    size="large" 
                    style={{ 
                      backgroundColor: '#8c6d53', 
                      borderColor: '#8c6d53', 
                      borderRadius: '6px',
                      width: '160px',
                      height: '45px',
                      fontWeight: '500',
                      boxShadow: 'none'
                    }}
                  >
                    Send Mail
                  </Button>
                </Form.Item>

              </Form>
            </Card>
          </Col>

        </Row>
      </div> 
     
    </>
  );
} 
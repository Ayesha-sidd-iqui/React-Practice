import React from 'react';
import { Typography, Button, Card, Space } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, ShoppingOutlined } from '@ant-design/icons';

import { Link } from 'react-router-dom';
import PrimaryBtn from '../../../Components/UI/Primary-btn/PrimaryBtn';
const { Title, Paragraph, Text } = Typography;

export default function OrderCompletePage() {
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');
          body {
            font-family: 'Poppins', sans-serif ;
          }
        `}
      </style>

   
      
      <div style={{ 
        padding: '60px 20px', 
        maxWidth: '1100px', 
        margin: '0 auto', 
        backgroundColor: '#fdfbf7', 
        minHeight: '80vh'
      }}>
        
    
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <Card 
            variant="borderless" 
            style={{ 
              backgroundColor: '#f5efe6', 
              borderRadius: '12px',
              padding: '30px 20px',
              textAlign: 'center',
              boxShadow: '0 6px 16px rgba(0,0,0,0.03)',
              position: 'relative'
            }}
          >
      
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              backgroundColor: '#fdfbf7', 
              margin: '0 auto 20px auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
            }}>
              <CheckCircleOutlined style={{ fontSize: '40px', color: '#8c6d53' }} />
            </div>

           
            <div style={{ position: 'absolute', top: '30px', left: '30px', color: '#c2b29f' }}>
              <ClockCircleOutlined style={{ fontSize: '28px' }} />
            </div>
            <div style={{ position: 'absolute', bottom: '40px', right: '30px', color: '#c2b29f' }}>
              <ShoppingOutlined style={{ fontSize: '28px' }} />
            </div>

            {/* Main Headings & Messages */}
            <Title level={2} style={{ color: '#2c221e', fontWeight: '600', marginBottom: '15px' }}>
              Your Order Is Completed!
            </Title>
            
            <Paragraph style={{ color: '#7a6a5d', maxWidth: '480px', margin: '0 auto 30px 80px', lineHeight: '1.6', textAlign: 'center' }}>
              Thank you for your order! Your order is being processed and will be completed within 3-6 hours. You will receive an email confirmation shortly.
            </Paragraph>

           <Link to="/home">
          <PrimaryBtn name={"Continue Shopping"}/></Link>
              
           

          </Card>
        </div>

      </div> 

    </>
  );
}
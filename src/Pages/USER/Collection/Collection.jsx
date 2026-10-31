import React from 'react';
import { Row, Col, Select, Button, Space } from 'antd';
import { AppstoreOutlined, UnorderedListOutlined } from '@ant-design/icons';
import Card from '../../../Components/PRODUCT/product-cart/Product-cart';
import './Collection.css';
import USerCategories from '../../../Components/HOME/Categories/Categories';
import leatherBag from '../../../assets/Classic Leather Bag.jpg';
import watch from '../../../assets/Elegant Wrist Watch.jpg';
import sunglasses from '../../../assets/Premium Sunglasses.jpg';
import sneakers from '../../../assets/Casual Sneakers.jpg';
import handbag from '../../../assets/Women Handbag.jpg';
import tshirt from '../../../assets/Classic T-Shirt.jpg';
import jacket from '../../../assets/Fashion Jacket.jpg';
import diamond from '../../../assets/Diamond Set.jpg';

const products = [
  { id: 1, title: 'Classic Leather Bag', newPrice: 120, oldPrice: 150, img: leatherBag },
  { id: 2, title: 'Elegant Wrist Watch', newPrice: 95, oldPrice: 125, img: watch },
  { id: 3, title: 'Premium Sunglasses', newPrice: 75, oldPrice: 100, img: sunglasses },
  { id: 4, title: 'Casual Sneakers', newPrice: 110, oldPrice: 140, img: sneakers },
  { id: 5, title: 'Women Handbag', newPrice: 135, oldPrice: 170, img: handbag },
  { id: 6, title: 'Classic T-Shirt', newPrice: 45, oldPrice: 60, img: tshirt },
  { id: 7, title: 'Fashion Jacket', newPrice: 150, oldPrice: 190, img: jacket },
  { id: 8, title: 'Diamond Set', newPrice: 125, oldPrice: 160, img: diamond },
    { id: 9, title: 'Women Handbag', newPrice: 135, oldPrice: 170, img: handbag },
  { id: 10, title: 'Classic T-Shirt', newPrice: 45, oldPrice: 60, img: tshirt },
  { id: 11, title: 'Fashion Jacket', newPrice: 150, oldPrice: 190, img: jacket },
  { id: 12, title: 'Diamond Set', newPrice: 125, oldPrice: 160, img: diamond },
];

const Collection = () => {
  return (

    
    <div className="shop-page">
      
      <div className="shop-toolbar">
        <div className="shop-count">
          Showing 1–{products.length} of {products.length} Products
        </div>

        <Space size="middle" wrap>
          <div className="shop-control">
            <span>Show:</span>
            <Select
              defaultValue={16}
              className="select-small"
              options={[
                { value: 8, label: '8' },
                { value: 12, label: '12' },
                { value: 16, label: '16' },
              ]}
            />
          </div>

          <div className="shop-control">
            <span>Sort:</span>
            <Select
              defaultValue="default"
              className="select-large"
              options={[
                { value: 'default', label: 'Default' },
                { value: 'price-low', label: 'Price: Low to High' },
                { value: 'price-high', label: 'Price: High to Low' },
                { value: 'title', label: 'Name (A - Z)' },
              ]}
            />
          </div>

          <Space size={4}>
            <Button type="primary" size="small" icon={<AppstoreOutlined />} />
            <Button size="small" icon={<UnorderedListOutlined />} />
          </Space>
        </Space>
      </div>
<USerCategories/>
      <Row gutter={[20, 20]}>
        {products.map((product) => (
          <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
           
            <Card items={product}/>
            
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Collection;
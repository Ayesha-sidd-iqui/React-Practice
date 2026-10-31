
import './cart.css';
import PrimaryBtn from '../../UI/Primary-btn/PrimaryBtn';
import { message } from 'antd';
import { useNavigate } from 'react-router-dom';

const Card = ({ items }) => {
  const { img, title, newPrice, oldPrice, }=items;
  const price = Number(newPrice);
  const oldValue = Number(oldPrice);
  const discount = oldValue > price ? Math.round(((oldValue - price) / oldValue) * 100) : 0;

const navigate = useNavigate();

const handleCart = () => {
  const Tokens = localStorage.getItem("Token");

  if (!Tokens) {
    message.error("Login First");
    navigate("/");
    return;
  }
  const Cart =JSON.parse(localStorage.getItem("Cart-Items"))|| []
 Cart.push(items)
localStorage.setItem('Cart-Items',JSON.stringify(Cart))
  message.success("Added to cart");
};
  return (
    <div className="product-card">
      <div className="product-img-box">
       <img
  src={img}
  alt={title}
  className="product-img"
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = "https://placehold.co/400x400?text=No+Image";
  }}
/>
        {discount > 0 && <span className="product-badge">{discount}% OFF</span>}
      </div>

      <div className="product-info">
        <h3 className="product-name">{title}</h3>

        <div className="product-price">
          <span className="new-price">${price.toFixed(2)}</span>
          {oldValue > 0 && <span className="old-price">${oldValue.toFixed(2)}</span>}
        </div>

      <PrimaryBtn style={{width:"100%"}} name={"Add TO Cart"}  onClick={handleCart}/>
      </div>
    </div>
  );
};

export default Card;
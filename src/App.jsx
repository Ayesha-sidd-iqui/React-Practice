import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./Components/LAYOUT";

import ContactUsPage from "./Pages/USER/Contact US/contact";
import Errorr from "./Pages/USER/Errorr/errorr";
import FAQPage from "./Pages/USER/FAQ/Faq";
import Home from "./Pages/USER/Home page/home";
import Login from "./Pages/AUTH/Login/login";
import OrderCompletePage from "./Pages/USER/Order-complete/order";

import CartPage from "./Pages/USER/Shopping-Cart/ShoppingCart";
import Signup from "./Pages/AUTH/SignUp/Signup";


import AdminRoutes from "./Pages/ROUTES/router";
import Deals from "./Pages/USER/Deals/deals";
import Collection from "./Pages/USER/Collection/Collection";



function App() {

 const token =localStorage.getItem("Token")
  return(
      <Routes>
        <Route element={<Layout/>}>
        
         <Route path="/home" element={<Home />} />
        <Route path="/collection" element={<Collection/>} />
        <Route path="/deals" element={<Deals/>} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/add-to-cart" element={<CartPage/>} />
        <Route path="/complete-order"  element={<OrderCompletePage/>}/>
      </Route>
      <Route path="/" element={<Login/>} />
  
        <Route path="/admin/*" element={<AdminRoutes/>} />
      
        <Route path="*" element={<Errorr />} />
         <Route path="/signup" element={<Signup />} />
     
      </Routes>
    
  );
}

export default App;
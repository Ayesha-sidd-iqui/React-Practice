import men from "../../../assets/men.jpg";
import women from "../../../assets/women.jpg";
import kids from "../../../assets/kids.jpg";
import accessories from "../../../assets/accesories.jpg";
import shoes from "../../../assets/shoes.jpg";
import bags from "../../../assets/bags.jpg";
import skincare from "../../../assets/skincare.jpg";
import React from "react";
import "./categories.css";

const categories = [
  { title: "Men", img: men },
  { title: "Women", img: women },
  { title: "Kids", img: kids },
  { title: "Accessories", img: accessories },
  { title: "Shoes", img: shoes },
  { title: "Bags", img: bags },
  { title: "SkinCare", img: skincare },
];

const USerCategories = () => {
  return (
    <section className="categories">
      <div className="categories-heading">
        <div className="categories-row">
          <div className="categories-tag"></div>
          <span className="categories-label">Categories</span>
        </div>
        <h2 className="categories-title">Browse By Category</h2>
      </div>

      <div className="categories-list">
        {categories.map((item) => (
          <div className="category-item" key={item.title}>
            <div className="category-circle">
              <img src={item.img} alt={item.title} />
            </div>
            <span className="category-name">{item.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default USerCategories;

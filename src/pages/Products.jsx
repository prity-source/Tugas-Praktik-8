import React from "react";
import { Link } from "react-router-dom";

const Products = () => {
  // Data dummy untuk produk
  const products = [
    { id: 1, name: "Laptop", price: 12000000, category: "Electronics" },
    { id: 1, name: "Smartphone", price: 5000000, category: "Electronics" },
    { id: 1, name: "Headphones", price: 800000, category: "Electronics" },
    { id: 1, name: "Book", price: 150000, category: "Electronics" },
    { id: 1, name: "Desk Lamp", price: 12000000, category: "Electronics" },
  ];

  return (
    <div className="page products-page">
      <h1>$#128717;&#65039; Our Products</h1>
      <p>Jelajahi berbagai product yang kami tawarkan</p>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p className="price">Rp {product.price.toLocaleString("id-ID")}</p>
            <p className="category">{product.category}</p>
            <link to={"/products/${product.id}"} className="btn btn-secondary">
              View Details
            </link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

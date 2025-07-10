import React,{ useState } from 'react';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="card p-3 m-2" style={{ width: "18rem" }}>
      <img src={product.image} className="card-img-top" alt={product.name} />
      <div className="card-body text-center">
        <h5 className="card-title">{product.name}</h5>
        <h5 className="card-text text-blue font-italic mb-0 mr-1 ">${product.price}</h5>
        <button type="button" className="btn btn-outline-primary font-weight-bold "onClick={() => addToCart(product)}>
        <i class="bi bi-cart-plus-fill"></i>




        </button>
       



      </div>
    </div>
  );
};

export default ProductCard;
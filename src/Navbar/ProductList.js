import React,{ useState } from 'react';
import ProductCard from './ProductCard';
import './logo.css'
import Navbar from './Navbar';


const products = [
  { id: 1, name: "Google Pixel - Black", price: 10, image: "google-pixel.png" },
  { id: 2, name: "Samsung S7", price: 16, image: "samsung.png" },
  { id: 3, name: "HTC 10 - Black", price: 8, image: "product-3.png" },
  { id: 4, name: "HTC 10 - White", price: 18, image: "product-4.png" },
  { id: 5, name: "HTC Desire 626s", price: 24, image: "product-5.png"},
  { id: 6, name: "Vintage Iphone", price: 17, image: "product-6.png"},
  { id: 7, name: "Iphone", price: 30, image: "product-7.png"},
  { id: 8, name: "Smashed Iphone", price: 2, image: "product-8.png"}
];






const ProductList = ({ addToCart }) => {
  return (
    <div style={{
      backgroundColor: "rgb(177,186,196)",
      minHeight: "100vh",
      width: "100vw",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }}>
      
      <div className="container mt-4">
        <div className="row">
        <div class="col-10 mx-auto my-2 text-center text-title">
          
          
        <h1 className="text-capitalize font-weight-bold text-dark">
          Our 
         <strong class="text-blue"> Products</strong>  
          
          </h1>
          </div>
          
          

          
        <div className="row">
          {products.map((product, index) => (
            <div key={index} className="col-md-3 col-sm-6">
              <div className="row">
                
              <ProductCard product={product} addToCart={addToCart} />
  



            </div>
            </div>
            
            
          ))}
        </div>
      </div>
    </div>
    </div>
    
    
    
    
  

    
    // <div className="container mt-4">
    //   <h2 className="text-center">Our Products</h2>
    //   <div className="d-flex flex-wrap justify-content-center">
        
    //     {products.map((product, index) => (
    //       <ProductCard key={index} product={product} addToCart={addToCart} />
    //     ))}
    //   </div>
    // </div>
    
  );
};


export default ProductList;


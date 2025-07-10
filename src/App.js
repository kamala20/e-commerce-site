import React, { useState } from 'react';
import Navbar from './Navbar/Navbar';
import ProductList from './Navbar/ProductList';
import Cart from './Navbar/Cart';

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    let productId = product.id;

    if (!productId) {
      productId = Date.now() + Math.random(); // Generate unique id
    }

    const existingProductIndex = cart.findIndex(item => item.id === productId);

    if (existingProductIndex !== -1) {
      const updatedCart = [...cart];
      updatedCart[existingProductIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, id: productId, quantity: 1 }]);
    }
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedCart = [...cart];
    updatedCart[index].quantity = newQuantity;
    setCart(updatedCart);
  };

  const onClearCart = () => {
    if (window.confirm("Are you sure you want to clear the cart?")) {
      setCart([]);
    }
  };

  return (
    <>
      <Navbar cartCount={cart.length} onCartClick={() => setShowCart(true)} />
      {showCart ? (
        <Cart 
          cart={cart} 
          removeFromCart={removeFromCart} 
          updateQuantity={updateQuantity} 
          onClearCart={onClearCart} 
          onBack={() => setShowCart(false)} 
        />
      ) : (
        <ProductList addToCart={addToCart} />
      )}
    </>
  );
}

export default App;
import React from 'react';

const Cart = ({ cart, removeFromCart, updateQuantity, onClearCart, onBack }) => {
  const totalPrice = cart.reduce((total, product) => {
    const price = parseFloat(product.price) || 0;
    const quantity = parseInt(product.quantity) || 0;
    return total + price * quantity;
  }, 0);

  return (
    <div className="container mt-4">
      <h2 className="text-center font-weight-bold text-dark">
        Your <strong className="text-primary">Cart</strong>
      </h2>

      {cart.length === 0 ? (
        <h1 className="text-center text-primary">YOUR CART IS CURRENTLY EMPTY</h1>
      ) : (
        <div className="table-responsive">
          <table className="table text-center">
            <thead>
              <tr>
                <th>PRODUCTS</th>
                <th>NAME</th>
                <th>PRICE</th>
                <th>QUANTITY</th>
                <th>REMOVE</th>
                <th>SUBTOTAL</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((product, index) => (
                <tr key={index}>
                  <td>
                    <img src={product.image} alt={product.name} style={{ width: "50px", height: "50px" }} />
                  </td>
                  <td>{product.name}</td>
                  <td>${parseFloat(product.price).toFixed(2)}</td>
                  <td>
                    <button 
                      className="btn btn-sm btn-outline-secondary" 
                      onClick={() => updateQuantity(index, product.quantity - 1)}
                    >-</button>
                    <span className="mx-2">{product.quantity}</span>
                    <button 
                      className="btn btn-sm btn-outline-secondary" 
                      onClick={() => updateQuantity(index, product.quantity + 1)}
                    >+</button>
                  </td>
                  <td>
                    <button className="btn btn-outline-warning" onClick={() => removeFromCart(index)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                  <td>${(product.price * product.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {cart.length > 0 && (
        <div className="text-center mt-4">
          <h4 className="text-dark font-weight-bold">
            Total: ${totalPrice.toFixed(2)}
          </h4>
          <button className="btn btn-outline-danger m-2" onClick={onClearCart}>
            CLEAR CART
          </button>
        </div>
      )}

      <div className="text-center mt-4">
        <button className="btn btn-outline-primary" onClick={onBack}>
          Back to Shopping
        </button>
      </div>
    </div>
  );
};

export default Cart;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';


const ShoppingCart = function() {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('cartItems')) || [];
        setCartItems(items);
    }, []);

    const updateQuantity = (id, qty) => {
        const updatedItems = cartItems.map(item =>
            item.product._id === id ? { ...item, qty: parseInt(qty) } : item
        );
        setCartItems(updatedItems);
        localStorage.setItem('cartItems', JSON.stringify(updatedItems));
    };

    const removeItem = (id) => {
        const updatedItems = cartItems.filter(item => item.product._id !== id);
        setCartItems(updatedItems);
        localStorage.setItem('cartItems', JSON.stringify(updatedItems));
    };

    const totalPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.qty, 0);

    return (
        <div className="cart-container">
            <h2>Shopping Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty. <Link to="/">Go shopping!</Link></p>
            ) : (
                <>
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div key={item.product._id} className="cart-item">
                                <img src={item.product.image} alt={item.product.name} />
                                <div className="cart-item-info">
                                    <h4>{item.product.name}</h4>
                                    <p>${item.product.price.toFixed(2)}</p>
                                    <input
                                        type="number"
                                        min="1"
                                        value={item.qty}
                                        onChange={(e) => updateQuantity(item.product._id, e.target.value)}
                                    />
                                    <button onClick={() => removeItem(item.product._id)}>Remove</button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="cart-summary">
                        <h3>Total Price: ${totalPrice.toFixed(2)}</h3>
                        <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>
                    </div>
                </>
            )}
        </div>
    );
};

export default ShoppingCart;
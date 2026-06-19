import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = function({ product }) {

    const priceINR = (product.price ).toFixed(2);

    const addToCart = () => {
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        const existItem = cartItems.find(item => item.product._id === product._id);
        
        if (existItem) {
            const updatedItems = cartItems.map(item =>
                item.product._id === product._id ? { ...item, qty: item.qty + 1 } : item
            );
            localStorage.setItem('cartItems', JSON.stringify(updatedItems));
        } else {
            const newItem = { product, qty: 1 };
            localStorage.setItem('cartItems', JSON.stringify([...cartItems, newItem]));
        }
        alert(`${product.name} added to cart!`);
    };

    return (
        <div className="product-card">
            <Link to={"/product/" + product._id}>
                <img src={product.image} alt={product.name} />
            </Link>
            <div className="product-info">
                <Link to={"/product/" + product._id}>
                    <h3>{product.name}</h3>
                </Link>
                <p className="price">₹{priceINR}</p>
                <p className="description">{product.description.substring(0, 70)}...</p>
                <button onClick={addToCart} className="add-to-cart-btn">Add to Cart</button>
            </div>
        </div>
    );
};

export default ProductCard;
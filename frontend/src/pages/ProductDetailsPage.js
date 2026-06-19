import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';


const ProductDetailsPage = function() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/products/${id}`);
                const data = await response.json();
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching product details:', error);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const addToCartHandler = () => {
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        const existItem = cartItems.find(item => item.product._id === product._id);
        
        if (existItem) {
            const updatedItems = cartItems.map(item =>
                item.product._id === product._id ? { ...item, qty: item.qty + qty } : item
            );
            localStorage.setItem('cartItems', JSON.stringify(updatedItems));
        } else {
            const newItem = { product, qty };
            localStorage.setItem('cartItems', JSON.stringify([...cartItems, newItem]));
        }
        alert('Product added to cart!');
    };

    if (loading) {
        return <div className="product-details-container">Loading...</div>;
    }

    if (!product) {
        return <div className="product-details-container">Product not found.</div>;
    }

    return (
        <div className="product-details-container">
            <div className="product-details-image">
                <img src={product.image} alt={product.name} />
            </div>
            <div className="product-details-info">
                <h2>{product.name}</h2>
                <p><strong>Price:</strong> ${product.price.toFixed(2)}</p>
                <p><strong>Brand:</strong> {product.brand}</p>
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Description:</strong> {product.description}</p>
                <div className="stock-info">
                    <strong>Status:</strong> {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                </div>
                {product.countInStock > 0 && (
                    <div className="quantity-control">
                        <label>Quantity:</label>
                        <input
                            type="number"
                            min="1"
                            max={product.countInStock}
                            value={qty}
                            onChange={(e) => setQty(parseInt(e.target.value))}
                        />
                    </div>
                )}
                <button onClick={addToCartHandler} disabled={product.countInStock === 0} className="add-to-cart-btn">
                    {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>
        </div>
    );
};

export default ProductDetailsPage;
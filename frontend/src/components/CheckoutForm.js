import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const CheckoutForm = function() {
    const [formData, setFormData] = useState({
        address: '', city: '', postalCode: '', country: '', paymentMethod: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        if (cartItems.length === 0) {
            alert('Your cart is empty.');
            return;
        }

        const order = {
            orderItems: cartItems.map(item => ({
                name: item.product.name,
                qty: item.qty,
                image: item.product.image,
                price: item.product.price,
                product: item.product._id
            })),
            shippingAddress: {
                address: formData.address,
                city: formData.city,
                postalCode: formData.postalCode,
                country: formData.country,
            },
            paymentMethod: formData.paymentMethod,
            totalPrice: cartItems.reduce((acc, item) => acc + item.product.price * item.qty, 0),
        };

        const token = localStorage.getItem('token');
        try {
            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(order)
            });

            if (response.ok) {
                localStorage.removeItem('cartItems');
                alert('Order placed successfully!');
                navigate('/orders');
            } else {
                alert('Failed to place order. Please try again.');
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('An error occurred during checkout.');
        }
    };

    return (
        <div className="checkout-container">
            <h2>Checkout</h2>
            <form onSubmit={handleSubmit}>
                <h3>Shipping Information</h3>
                <div className="form-group">
                    <label>Address</label>
                    <input type="text" name="address" value={formData.address} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>City</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Postal Code</label>
                    <input type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Country</label>
                    <input type="text" name="country" value={formData.country} onChange={handleChange} required />
                </div>

                <h3>Payment Method</h3>
                <div className="form-group">
                    <label>
                        <input type="radio" name="paymentMethod" value="PayPal" onChange={handleChange} required />
                        PayPal
                    </label>
                    <label>
                        <input type="radio" name="paymentMethod" value="Stripe" onChange={handleChange} required />
                        Stripe
                    </label>
                </div>
                <button type="submit" className="checkout-submit-btn">Place Order</button>
            </form>
        </div>
    );
};

export default CheckoutForm;
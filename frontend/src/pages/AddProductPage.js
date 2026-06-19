import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddProductPage = function() {
    const [formData, setFormData] = useState({
        name: '', price: '', image: '', brand: '', category: '', description: '', countInStock: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        const token = localStorage.getItem('token');
        if (!token) {
            setMessage('You must be logged in as an admin.');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setMessage('Product added successfully!');
                navigate('/');
            } else {
                const data = await response.json();
                setMessage(data.message || 'Failed to add product.');
            }
        } catch (error) {
            setMessage('Server error. Please try again.');
        }
    };

    return (
        <div className="form-container">
            <h2>Add New Product</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Price</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Image URL</label>
                    <input type="text" name="image" value={formData.image} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Brand</label>
                    <input type="text" name="brand" value={formData.brand} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Category</label>
                    <input type="text" name="category" value={formData.category} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea name="description" value={formData.description} onChange={handleChange}></textarea>
                </div>
                <div className="form-group">
                    <label>Count In Stock</label>
                    <input type="number" name="countInStock" value={formData.countInStock} onChange={handleChange} required />
                </div>
                <button type="submit">Add Product</button>
            </form>
            {message && <p className="message">{message}</p>}
        </div>
    );
};

export default AddProductPage;
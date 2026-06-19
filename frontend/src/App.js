import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import HomePage from './pages/HomePage.js';
import ProductDetailsPage from './pages/ProductDetailsPage.js';
import LoginPage from './pages/LoginPage.js';
import RegisterPage from './pages/RegisterPage.js';
import ShoppingCart from './components/ShoppingCart.js';
import CheckoutForm from './components/CheckoutForm.js';
import ProfilePage from './pages/ProfilePage.js';
import OrderHistory from './components/OrderHistory.js';
import AddProductPage from './pages/AddProductPage.js';

const App = function() {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <BrowserRouter>
            <div className="app-container">
                <Header onSearch={setSearchQuery} />
                <main>
                    <Routes>
                        <Route path="/" element={<HomePage searchQuery={searchQuery} />} />
                        <Route path="/product/:id" element={<ProductDetailsPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/cart" element={<ShoppingCart />} />
                        <Route path="/checkout" element={<CheckoutForm />} />
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/orders" element={<OrderHistory />} />
                        <Route path="/add-product" element={<AddProductPage />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    );
};

export default App;
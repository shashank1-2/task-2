import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard.js';

const HomePage = function({ searchQuery }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [filters, setFilters] = useState({ category: '', minPrice: '', maxPrice: '' });
    const [appliedFilters, setAppliedFilters] = useState({ q: '', category: '', minPrice: '', maxPrice: '' });

    useEffect(function() {
        const fetchProducts = async function() {
            setLoading(true);
            setError(false);

            const params = new URLSearchParams({ ...appliedFilters, q: searchQuery }).toString();

            try {
                const response = await fetch(`http://localhost:5000/api/products?${params}`);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const result = await response.json();
                
                if (result.success && Array.isArray(result.data)) {
                    setProducts(result.data);
                } else {
                    setProducts([]);
                }
            } catch (err) {
                console.error('Error fetching products:', err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [appliedFilters, searchQuery]);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const applyFilters = () => {
        setAppliedFilters(filters);
    };

    if (loading) {
        return (
            <div className="loading-container">
                <p>Loading products...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <p>Failed to load products. Please try again later.</p>
            </div>
        );
    }

    return (
        <div className="homepage-container">
            <h1>Our Products</h1>
            <div className="filter-panel">
                <input
                    type="text"
                    name="category"
                    placeholder="Filter by category"
                    value={filters.category}
                    onChange={handleFilterChange}
                />
                <input
                    type="number"
                    name="minPrice"
                    placeholder="Min Price"
                    value={filters.minPrice}
                    onChange={handleFilterChange}
                />
                <input
                    type="number"
                    name="maxPrice"
                    placeholder="Max Price"
                    value={filters.maxPrice}
                    onChange={handleFilterChange}
                />
                <button onClick={applyFilters} className="apply-btn">Apply Filters</button>
            </div>
            <div className="product-list">
                {products.length === 0 ? (
                    <p>No products found matching your criteria.</p>
                ) : (
                    products.map(function(product) {
                        return <ProductCard key={product._id} product={product} />;
                    })
                )}
            </div>
        </div>
    );
};

export default HomePage;
import React, { useState, useEffect } from 'react';


const OrderHistory = function() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch('http://localhost:5000/api/orders/myorders', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    setOrders(data);
                } else {
                    console.error('Failed to fetch orders.');
                }
            } catch (error) {
                console.error('Error fetching orders:', error);
            }
            setLoading(false);
        };

        fetchOrders();
    }, []);

    if (loading) {
        return <div className="order-history-container">Loading orders...</div>;
    }

    if (orders.length === 0) {
        return <div className="order-history-container"><p>You have no past orders.</p></div>;
    }

    return (
        <div className="order-history-container">
            <h2>My Orders</h2>
            {orders.map(order => (
                <div key={order._id} className="order-card">
                    <h3>Order #{order._id.substring(0, 10)}</h3>
                    <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                    <p><strong>Total:</strong> ${order.totalPrice.toFixed(2)}</p>
                    <p><strong>Status:</strong> {order.isDelivered ? 'Delivered' : 'Processing'}</p>
                    <h4>Items:</h4>
                    <ul>
                        {order.orderItems.map(item => (
                            <li key={item.product}>
                                {item.qty} x {item.name} (${item.price.toFixed(2)})
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default OrderHistory;
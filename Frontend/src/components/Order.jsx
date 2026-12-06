import React, { useEffect } from 'react'
import { useDispatch, useSelector } from "react-redux"
import { Link } from 'react-router-dom'
import { fetchOrders } from '../services/orderThunks'


const Order = () => {
    const dispatch = useDispatch();
    const { orders, status, error } = useSelector((state) => state.orders);
    const { products } = useSelector((state) => state.products);


    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    const getProductDetails = (productId) => {
        return products.find(product => product.id === productId);
    };

    // Calculate total for a single order
    const calculateOrderTotal = (items) => {
        return items.reduce((total, item) => {
            const product = getProductDetails(item.productId);
            return total + (product ? product.price * item.quantity : 0);
        }, 0);
    };


    return (
        <div className="container my-5" style={{ maxWidth: "700px" }}>
            {orders.length > 0 ? (
                <div className="orders-container">
                    {orders.map((order, orderIndex) => (
                        <div key={orderIndex} className="card mb-4 bg-dark text-light">
                            <div className="card-header">
                                <h4>Order #{orderIndex + 1}</h4>
                                <p className="mb-0">User ID: {order.userId}</p>
                            </div>

                            <div className="card-body">
                                {order.items.map((item, itemIndex) => {
                                    const product = getProductDetails(item.productId);
                                    return product ? (
                                        <div key={itemIndex} className="row mb-3 align-items-center">
                                            <div className="col-md-3">
                                                <img
                                                    src={product.image}
                                                    className="img-fluid rounded"
                                                    alt={product.name}
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <h5>{product.name}</h5>
                                                <p className="mb-0">Quantity: {item.quantity}</p>
                                                <p className="mb-0">Price per unit: ₹{product.price}</p>
                                            </div>
                                            <div className="col-md-3 text-end">
                                                <p className="mb-0">
                                                    Subtotal: ₹{(product.price * item.quantity).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div key={itemIndex} className="alert alert-warning">
                                            Product not found (ID: {item.productId})
                                        </div>
                                    );
                                })}

                                <div className="border-top pt-3 mt-3">
                                    <h5 className="text-end">
                                        Order Total: ₹{calculateOrderTotal(order.items).toFixed(2)}
                                    </h5>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center">
                    <h1>No Orders found!</h1>
                    <Link to="/" >
                        <button
                            className="btn btn-warning"
                        >
                            Continue Shopping...
                        </button>
                    </Link>
                </div>
            )}
        </div>
    )
}

export default Order

import React from 'react'
import { useSelector, useDispatch} from "react-redux"
import { selectCartItems, selectCartTotalPrice } from '../features/cart/cartSlice'
import { clearCart } from '../redux/cartSlice/index.jsx'
import { Link } from 'react-router-dom'
import {createOrder} from '../services/orderThunks'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItem = useSelector(selectCartItems);
  const totalPrice = useSelector(selectCartTotalPrice);
  const user = useSelector((state) => state.login);
  const {orders, status, error} = useSelector((state) => state.orders);
  console.log("Cart items =", cartItem)
  
  const placeOrder = () => {
    if (user) {
      const order = {
        userId: user.id,
        items: cartItem.map((item) => {
          return {
            productId: item.id,
            quantity: 1,
          };
        }),
      }
      dispatch(createOrder(order));
    }
  }
  if (status === 'success') {
    dispatch(clearCart());
    navigate("/order-success");
  }
  return (
    <div>
      <div className="container text-center my-5" style={{ width: "700px" }}>
        {cartItem.length !== 0 && (
          <div className="mb-4">
            <h3>Cart Items Total Price: <span className="text-success">{totalPrice} ₹</span></h3>
          </div>
        )}
        {cartItem.length === 0 && (
          <>
            <h1>Your Cart is Empty</h1>
            <Link to={"/"} className="btn btn-warning mx-3">
              Continue Shopping...
            </Link>
          </>

        )}


        {cartItem.map((item) => (
          <div key={item.id} className="container ">
            <div className="card mb-3 bg-dark text-light text-center" style={{ maxWidth: 540 }}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img src={item.image} className="img-fluid rounded-start" alt="..." />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text">{item.description}</p>
                    <button className="btn btn-primary mx-3">{item.price}{" "}₹</button>
                    <button className="btn btn-warning">Buy Now</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))
        }

        {cartItem.length !== 0 && (
          <div>
            <button
              className="btn btn-danger mx-3"
              onClick={() => dispatch(clearCart())}
            >

              Clear Cart
            </button>
            <button className="btn btn-success mx-3" onClick={placeOrder}>
              Place Order
            </button>
          </div>

        )}

      </div>
    </div>
  )
}

export default Cart

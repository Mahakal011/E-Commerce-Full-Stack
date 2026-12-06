import React from 'react'
import Cart from './components/Cart'
import Navbar from './components/Navbar'
import Product from './components/Product'
import ProductSearch from './components/ProductSearch';
import Login from './components/Login'
import Signup from './components/Signup'
import Profile from './components/Profile'
import Order from './components/Order'
import OrderSucess from './components/OrderSucess';


import { BrowserRouter, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';


const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/search" element={<ProductSearch />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/order" element={<Order />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-success" element={<OrderSucess />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
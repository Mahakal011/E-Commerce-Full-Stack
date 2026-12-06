import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchProducts } from '../services/productThunks';
import { selectCartItems } from '../features/cart/cartSlice';
import { setSearchQuery } from '../features/products/productSlice';
import ProfileMenu from './ProfileMenu';
import '../Deco/Navbar.css'; // Custom CSS for enhancements

const Navbar = () => {
  const dispatch = useDispatch();
  const {isLoggedIn, user } = useSelector((state) => state.login);
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');
  const cartItems = useSelector(selectCartItems);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(searchInput));
    dispatch(fetchProducts({
      searchQuery: searchInput,
      categoryId: '',
      minRange: 10000,
      maxRange: 80000,
      bransIds: []
    }));
    navigate('/search');
  };

  
  return (
    <div className="nav_bar sticky-top navbar-custom">
      {/* Logo */}
      <Link to="/" className="navbar-logo">
        <h2>SHOPPING CART</h2>
      </Link>

      {/* Search Form */}
      <form className="d-flex search-form" role="search" onSubmit={handleSearch}>
        <input
          className="form-control me-2 search-input"
          type="search"
          placeholder="Search"
          aria-label="Search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button className="btn btn-success search-button" type="submit">Search</button>
      </form>

      {/* User and Cart Section */}
      <div className="d-flex align-items-center">
        {isLoggedIn ? (
          <div className="d-flex align-items-center">
            {/* Profile Menu */}
            <ProfileMenu />

            {/* Welcome Message */}
            <h5 className="text-white ms-3">Hi, {user?.name}</h5>

          </div>
        ) : (
          <Link to="/login">
            <button type="button" className="btn btn-warning ms-3">Login</button>
          </Link>
        )}

        {/* Cart Icon */}
        <Link to="/cart" className="ms-3">
          <button type="button" className="btn btn-primary position-relative cart-button">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cartItems.length}
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;

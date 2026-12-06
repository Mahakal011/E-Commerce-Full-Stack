import React from "react";
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../features/login/loginSlice';

const ProfileMenu = () => {
  const dispatch = useDispatch();
  const { isLoggedIn, user } = useSelector((state) => state.login);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="dropdown">
      {/* Profile Icon */}
      <button
        className="btn btn-light dropdown-toggle"
        type="button"
        id="profileDropdown"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <i className="bi bi-person-circle" style={{ fontSize: "24px" }}></i>
      </button>

      {/* Dropdown Menu */}
      <ul
        className="dropdown-menu dropdown-menu-end"
        aria-labelledby="profileDropdown"
        onMouseEnter={(e) => {
          e.target.closest('.dropdown').classList.add('show');
          e.target.closest('.dropdown-menu').classList.add('show');
        }}
        onMouseLeave={(e) => {
          e.target.closest('.dropdown').classList.remove('show');
          e.target.closest('.dropdown-menu').classList.remove('show');
        }}
      >
        <Link to = {"/order"} >
          <button className="dropdown-item">Orders</button>
        </Link>
        <Link to = "/profile">
          <button className="dropdown-item">Profile</button>
        </Link>
        <li>
          <button  onClick={handleLogout} className="dropdown-item">Logout</button>
        </li>
      </ul>
    </div>
  );
};

export default ProfileMenu;

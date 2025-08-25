import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {

  const handleLogout = () => {
    alert('logout sucssesfully')
    window.location.href = "/login";
    localStorage.removeItem("token");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">MyStore</h2>
      <div className="nav-links">
        <Link to={'/Home'}>Home</Link>
        <Link to={'/Addproduct'}>AddProduct</Link>
        <Link to={'/Product'}>Product</Link>
        <Link to={'/login'}>Login</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  )
}

export default Navbar
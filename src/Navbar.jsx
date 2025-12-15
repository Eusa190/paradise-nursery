import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Navbar.css';

function Navbar() {
    const cartItems = useSelector(state => state.cart.items);
    const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/" className="navbar-logo">Paradise Nursery</Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/products" className="nav-link">Plants</Link>
                <Link to="/cart" className="nav-link cart-link">
                    Cart
                    <span className="cart-badge">{totalQuantity}</span>
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;

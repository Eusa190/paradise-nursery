import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  return (
    <Router>
      <header>
        <Link to="/">Home</Link> | <Link to="/products">Plants</Link> | <Link to="/cart">Cart</Link>
      </header>
      <Routes>
        <Route path="/" element={<AboutUs />} /> {/* Assuming Landing Page requirements were vague, usually AboutUs or dedicated Landing */}
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </Router>
  );
}

export default App;

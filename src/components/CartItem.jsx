import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../redux/CartSlice';
import './CartItem.css';

function CartItem() {
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    const calculateTotalAmount = () => {
        return cart.reduce((total, item) => total + parseFloat(item.cost.slice(1)) * item.quantity, 0).toFixed(2);
    };

    const handleContinueShopping = () => {
        // Basic navigation or alert
        alert("Functionality to be added");
    };

    const handleCheckout = () => {
        alert("Coming Soon");
    };

    return (
        <div className="cart-container">
            <h2>Total Cart Amount: ${calculateTotalAmount()}</h2>
            <button onClick={handleContinueShopping}>Continue Shopping</button>
            <button onClick={handleCheckout}>Checkout</button>

            <div>
                {cart.map(item => (
                    <div className="cart-item" key={item.name}>
                        <img src={item.image} alt={item.name} height="50" />
                        <div>{item.name}</div>
                        <div>{item.cost}</div>
                        <div>
                            <button onClick={() => dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }))}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))}>+</button>
                        </div>
                        <div>Total: ${(parseFloat(item.cost.slice(1)) * item.quantity).toFixed(2)}</div>
                        <button onClick={() => dispatch(removeItem(item.name))}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CartItem;

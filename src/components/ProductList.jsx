import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/CartSlice';
import './ProductList.css';

function ProductList() {
    const dispatch = useDispatch();
    const [disabledButtons, setDisabledButtons] = useState([]); // Track added items

    const plants = [
        { name: "Snake Plant", cost: "$15", image: "https://placehold.co/150", category: "Low Light" },
        { name: "Spider Plant", cost: "$12", image: "https://placehold.co/150", category: "Low Light" },
        { name: "Peace Lily", cost: "$18", image: "https://placehold.co/150", category: "Low Light" },
        { name: "Lavender", cost: "$20", image: "https://placehold.co/150", category: "Aromatic" },
        { name: "Jasmine", cost: "$22", image: "https://placehold.co/150", category: "Aromatic" },
        { name: "Aloe Vera", cost: "$10", image: "https://placehold.co/150", category: "Succulent" },
    ];

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
        setDisabledButtons([...disabledButtons, plant.name]);
    };

    return (
        <div className="product-list">
            {plants.map((plant) => (
                <div key={plant.name} className="product-card">
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p>{plant.cost}</p>
                    <button
                        disabled={disabledButtons.includes(plant.name)}
                        onClick={() => handleAddToCart(plant)}
                    >
                        {disabledButtons.includes(plant.name) ? "Added" : "Add to Cart"}
                    </button>
                </div>
            ))}
        </div>
    );
}

export default ProductList;

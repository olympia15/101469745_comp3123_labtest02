import React from 'react';
import './WeatherCard.css';

// function component to receive props from parent
const WeatherCard = ({ icon, label, details }) => {
    return (
        <div className="weather-detail-card">
            <span className="card-icon">{icon}</span>
            <p className="card-label">{label}</p>
            <p className="card-value">{details}</p>
        </div>
    );
};

export default WeatherCard;
import React from 'react';
import './WeatherCard.css';

// function component to receive props from parent
const WeatherCard = ({ iconCode, label, details }) => {
    return (
        <div className="weather-detail-card">
            <img 
                src={`https://openweathermap.org/img/wn/${iconCode}.png`} 
                className="card-icon-img"
            />
            <p className="card-label">{label}</p>
            <p className="card-value">{details}</p>
        </div>
    );
};

export default WeatherCard;
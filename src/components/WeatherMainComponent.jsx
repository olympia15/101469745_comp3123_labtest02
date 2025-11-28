import React, {Component} from 'react';
import axios from 'axios';
import './WeatherComponent.css';
import WeatherCard from './WeatherCardComponent';

export default class WeatherMain extends Component {

    // default state values
    state = {
        city: "Toronto",
        query: "",
        weatherData: null,
        loading: false,
        error: null
    }

    componentDidMount(){

        axios.get("http://api.openweathermap.org/data/2.5/weather?q=Toronto&appid=2790b12e3e91bd273ca77f0a9f45fdb7&units=metric")
        .then(res => {
            console.log(res.data);
            const weatherData = res.data;
            this.setState({
                weatherData: weatherData
            });
        })
        .catch(error => {
            console.error("There was an error fetching the weather data!", error);
        });
    }

    // method for fetching weather data from API
    fetchWeatherData = (city) => {
        this.setState({loading: true, error: null});
        axios.get(`http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2790b12e3e91bd273ca77f0a9f45fdb7&units=metric`)
        .then(res => {
            console.log(res.data);
            this.setState({
                weatherData: res.data,
                loading: false,
                error: null
            });
        })
        .catch(error => {
            console.error("There was an error fetching the weather data!", error);
            this.setState({
                loading: false,
                error: "City not found. Please try again.",
                weatherData: null,
                loading: false
            });
        });
    }

    // method for handling input change
    handleInputChange = (e) => {
        e.preventDefault();
        this.setState({query: e.target.value});
    }

    // method for input validation
    validateInput = () => {
        return this.state.query.trim() !== "";
    }

    // method for handling form submission
    handleFormSubmit = (e) => {
        e.preventDefault();
        if(this.validateInput()){
            this.fetchWeatherData(this.state.query);
        } else {
            this.setState({error: "Please enter a city name."});
        }
    }


    render() {

        const {weatherData, loading, error, query: searchInput} = this.state;

        return (
            <div className="weather-app-container">
                <div className="content-wrapper">
                    {/* header */}
                    <header className="header">
                        <div className="header-content">
                            <h1 className="header-title">Weather App</h1>
                        </div>
                        <p className="header-subtitle">Get real-time weather information for any city!</p>
                    </header>

                    {/* search bar */}
                    <form onSubmit={this.handleFormSubmit} className="search-container">
                        <div className="search-wrapper">
                            <input type="text" value={searchInput} onChange={this.handleInputChange} placeholder="Enter city name..." className="search-input"/>
                            <button type='submit' className="search-button">Search</button>
                        </div>
                    </form>

                    {/* loading state */}
                    {loading && (
                        <div className="loading-container">
                            <div className="spinner"></div>
                            <p className="loading-text">Loading weather data...</p>
                        </div>
                    )}

                    {/* error state */}
                    {error && (
                        <div className="error-container">
                            <p className="error-text">{error}</p>
                        </div>
                    )}

                    {/* weather display */}
                    {weatherData && !loading && (
                        <div className="weather-card">
                            {/* location */}
                            <div className="location-header">
                                <h2 className="location-text">
                                    {weatherData.name}, {weatherData.sys.country}
                                </h2>
                            </div>

                            {/* weather info */}
                            <div className="main-weather">
                                <img
                                    src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`}
                                    className="weather-icon"
                                />
                                <p className="temperature">
                                    {Math.round(weatherData.main.temp)}°C
                                </p>
                                <p className="condition">
                                    {weatherData.weather[0].description}
                                </p>
                                <p className="feels-like">
                                    Feels like {Math.round(weatherData.main.feels_like)}°C
                                </p>
                            </div>

                            {/* weather detail grid with props from WeatherCard child component */}
                            <div className="weather-grid">
                                <WeatherCard
                                    icon="01d"
                                    label="Temperature"
                                    value={`${Math.round(weatherData.main.temp)}°C`}
                                />
                                <WeatherCard
                                    icon="50d"
                                    label="Humidity"
                                    value={`${weatherData.main.humidity}%`}
                                />
                                <WeatherCard
                                    icon="01d"
                                    label="Pressure"
                                    value={`${weatherData.main.pressure} hPa`}
                                />
                                <WeatherCard
                                    icon={weatherData.weather[0].icon}
                                    label="Description"
                                    value={weatherData.weather[0].description}
                                />
                            </div>
                        </div>
                    )}

                    {/* default display */}
                    {!weatherData && !loading && !error && (
                        <div className="instructions-container">
                            <p className="instructions-welcome">Welcome!</p>
                            <p className="instructions-text">
                                Enter a city name above to see the current weather conditions.
                            </p>
                        </div>
                    )}
                </div>
            </div>

        )
    }

}


import React, {Component} from 'react';
import axios from 'axios';
import './WeatherComponent.css';

export default class WeatherComponent extends Component {


    state = {
        city: "Toronto",
        query: "",
        weatherData: [],
        loading: false,
        error: null
    }

    componentDidMount(){

        axios.get("http://api.openweathermap.org/data/2.5/weather?q=Toronto&appid=2790b12e3e91bd273ca77f0a9f45fdb7")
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

    render() {
        return (
            <div className="container">
                <h1 className='header'>Current Weather in: {this.state.weatherData.name}</h1>
                <div className='weather-card'>
                    {this.state.weatherData.map((weather, index) => (
                        

                        
                    ))}
                    
                </div>          
            
            
            </div>

        )
    }

}


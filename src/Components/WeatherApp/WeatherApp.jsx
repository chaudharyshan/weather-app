import React, { useState } from 'react'
import './WeatherApp.css'

import search_icon from '../Assets/search.png'
import clear_icon from '../Assets/clear-day.svg'
import clear_icon_n from '../Assets/clear-night.svg'
import cloud_icon from '../Assets/overcast.svg'
import drizzle_icon from '../Assets/partly-cloudy-day-haze.svg'
import rain_icon from '../Assets/rain.svg'
import snow_icon from '../Assets/snow.svg'
import wind_icon from '../Assets/wind.svg'
import humidity_icon from '../Assets/raindrops.svg'
import cloud_video from '../Assets/cloud.mp4'


export const WeatherApp = () => {
    let api_key ="a7ad62548aca0fa75bc7a105a21c7215";

    const [wicon,setWicon] = useState(cloud_icon);

    const search = async () => {
        const element = document.getElementsByClassName("cityInput")
        if (element[0].value==="") 
        {
            return 0;
            
        }
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${element[0].value}&units=Metric&appid=${api_key}`;

        

        let response = await fetch(url);
        let data = await response.json();
        const humidity = document.getElementsByClassName("humidity-percent")
        const wind = document.getElementsByClassName("wind-rate")
        const temprature = document.getElementsByClassName("weather-temp")
        const location = document.getElementsByClassName("weather-location")

        humidity[0].innerHTML = data.main.humidity+ " %";
        wind[0].innerHTML = Math.floor(data.wind.speed) + " Km/h";
        temprature[0].innerHTML = Math.floor(data.main.temp) + "°C";
        location[0].innerHTML = data.name;

        if(data.weather[0].icon==="01d")
        {
            setWicon(clear_icon);
        }

        else if(data.weather[0].icon==="01n")
        {
            setWicon(clear_icon_n);
        }

        else if(data.weather[0].icon==="02d" || data.weather[0].icon==="02n")
        {
            setWicon(cloud_icon);
        }
        else if(data.weather[0].icon==="03d" || data.weather[0].icon==="03n")
        {
            setWicon(drizzle_icon);
        }
        else if(data.weather[0].icon==="04d" || data.weather[0].icon==="04n")
        {
            setWicon(drizzle_icon);
        }
        else if(data.weather[0].icon==="09d" || data.weather[0].icon==="09n")
        {
            setWicon(rain_icon);
        }
        else if(data.weather[0].icon==="10d" || data.weather[0].icon==="10n")
        {
            setWicon(rain_icon);
        }
        else if(data.weather[0].icon==="13d" || data.weather[0].icon==="13n")
        {
            setWicon(snow_icon);
        }
        else
        {
            setWicon(clear_icon);
        }


    }
  return (
    <div className='container'>
    
        <div className='top-bar'>
            <input type="text" className="cityInput" placeholder='search'/>
            <div className="search-icon" onClick={()=>{search()}}>
                <img src={search_icon} alt="" />
            </div>
        </div>
        <hr class="line"></hr>
        <div className='weather-image'>
            <img src={wicon} alt="" />
            <img className='icon-blur' src={wicon} alt="" />
        </div>
        <div className="weather-temp">24°C</div>
        <div className="weather-location">London</div>
        <hr class="line"></hr>
        <div className="data-container">
            <div className="element">
                <img src={humidity_icon} alt="" className="icon" />
                <div className="data">
                    <div className="humidity-percent">64%</div>
                    <div className="text">Humidity</div>
                </div>
            </div>
            <hr class="line"></hr>
            <div className="element">
                <img src={wind_icon} alt="" className="icon" />
                <div className="data">
                    <div className="wind-rate">18 km/h</div>
                    <div className="text">Wind Speed</div>
                </div>
            </div>
        </div>
        

    </div>
  )
}

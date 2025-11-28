import { useState } from "react";
import "./Weather.css";

const API_KEY = "64aa08cf02bf3430f2cf9d02c421853d"; 

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    setWeather(data);
    setCity("");
  };

  return (
    <div className="weather-container">
      <h1 className="title">Weather App</h1>
      <form onSubmit={fetchWeather} className="search-form">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {weather && weather.main ? (
        <div className="weather-info">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p>{Math.round(weather.main.temp)}°C</p>
          <p>{weather.weather[0].main}</p>
          <p>Humidity: {weather.main.humidity}%</p>
        </div>
      ) : null}
    </div>
  );
};

export default Weather;
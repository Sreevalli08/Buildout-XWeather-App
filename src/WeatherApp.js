import React, { useState } from "react";
// import App from "./App";

function WeatherApp() {
  // State to store user input city
  const [city, setCity] = useState("");

  // State to store fetched weather data
  const [weatherData, setWeatherData] = useState(null);

  // State to handle loading message
  const [loading, setLoading] = useState(false);

  // Function to fetch weather info for a city
  const fetchWeather = async () => {
    if (!city) return; // Do nothing if input is empty

    setLoading(true); // Show loading message
    setWeatherData(null); // clear previos data.

    try {
      const API_KEY = "f74785e1981a414b81d64417250307"; // API Key
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );

      if (!response.ok) throw new Error(); // Handle non-200 responses

      const data = await response.json(); // Convert response to JSON
      setWeatherData(data); // Set state with new data city.
    } catch (error) {
      alert("Failed to fetch weather data"); //Allert for invalid
    } finally {
      setLoading(false); // Stop Loading
    }
  };

  return (
    <div className="weather">
      {/* Search input and button */}
      <div className="search-bar">
        <input
          className="text"
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather} className="search">
          Search
        </button>
      </div>

      {/* Loading message */}

      {loading && <p>Loading data...</p>}

      {/* Display weather data if available */}
      {weatherData && (
        <div className="weather-cards">
          <div className="weather-card">
            <h3>Temperature</h3>
            <p>{weatherData.current.temp_c} °C</p>
          </div>

          <div className="weather-card">
            <h3>Humidity</h3>
            <p>{weatherData.current.humidity} %</p>
          </div>

          <div className="weather-card">
            <h3>Condition</h3>
            <p>{weatherData.current.condition.text}</p>
          </div>

          <div className="weather-card">
            <h3>Wind Speed</h3>
            <p>{weatherData.current.wind_kph} kph</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;

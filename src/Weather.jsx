import React, { useState, useRef, useEffect } from "react";
import "./Weather.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mapHeight, setMapHeight] = useState(300);
  // const [hourly, setHourly] = useState([]);
  // const [weekly, setWeekly] = useState([]);
  // const [timezoneOffset, setTimezoneOffset] = useState(0);

  const cardRef = useRef(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const fetchWeather = async () => {
    if (!city) {
      setError("Abeg enter a city name");
      return;
    }

    try {
      setError("");
      setLoading(true);
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();
      if (data.cod !== 200) {
        throw new Error(data.message || "City not found");
      }

      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cardRef.current) {
      setMapHeight(cardRef.current.offsetHeight);
    }
  }, [weather]);

  return (
    <div className="weather-container">
      <h1 className="title">Weather App</h1>
      <background img> </background>

      <div className="search-box">
        <input
          type="text"
          value={city}
          placeholder="Enter city..."
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {/* Loader overlay */}
      {loading && (
        <div className="loading-overlay">
          <div className="loader" />
          <div className="loading-text">Fetching weather data...</div>
        </div>
      )}

      {weather && !loading && (
        <div className="content-row">
          {/* Weather Card */}
          <div className="weather-card" ref={cardRef}>
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
              alt="weather icon"
            />
            <h3>{Math.round(weather.main.temp)}°C</h3>
            <p className="description">{weather.weather[0].description}</p>
            <p>
              💨 {weather.wind.speed} m/s | 💧 {weather.main.humidity}%
            </p>
          </div>
        
        {/* {weather && !loading && (
        <div className="forecast-section">
          <h3>Next 24 hours</h3>
          <HourlyForecast items={hourly} tzOffset={timezoneOffset} />
          <h3>Next 7 days</h3>
          <WeeklyForecast days={weekly} tzOffset={timezoneOffset} />
        </div>
      )}
    </div>
  );
}; */}
          {/* Map */}
          <div className="map-container" style={{ height: `${mapHeight}px` }}>
            <MapContainer
              center={[weather.coord.lat, weather.coord.lon]}
              zoom={10}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[weather.coord.lat, weather.coord.lon]}>
                <Popup>
                  {weather.name} — {Math.round(weather.main.temp)}°C
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;
  
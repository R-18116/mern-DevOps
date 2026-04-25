import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Droplets, Wind, CloudRain } from 'lucide-react';
import './index.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (searchCity) => {
    if (!searchCity) return;
    setLoading(true);
    setError('');
    
    try {
      // In development, this contacts the Node.js backend proxy
      // Port 5000 is used since docker API serves on 5000, 
      // but we should use a relative URL if both are behind NGINX. 
      // For a simple local setup we assume the backend runs on localhost:5000
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.get(`${apiUrl}/api/weather?city=${searchCity}`);
      setWeather(response.data);
    } catch (err) {
      console.error(err);
      setError('City not found or server error');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  // initial load
  useEffect(() => {
    fetchWeather('London');
  }, []);

  return (
    <div className="app-container">
      <div className="weather-card">
        <form onSubmit={handleSearch} className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <Search size={20} />
          </button>
        </form>

        {loading && <div className="loading">Fetching Weather...</div>}
        {error && <div className="error">{error}</div>}

        {weather && !loading && (
          <div className="weather-info">
            <h2 className="city-name">{weather.city}</h2>
            <div className="condition">{weather.condition}</div>
            
            <div className="temperature">
              {weather.temperature}<span className="unit">°C</span>
            </div>
            
            <div className="details">
              <div className="detail-item">
                <Droplets size={20} color="#94a3b8" />
                <span className="detail-value">{weather.humidity}%</span>
                <span className="detail-label">Humidity</span>
              </div>
              <div className="detail-item">
                <Wind size={20} color="#94a3b8" />
                <span className="detail-value">12 km/h</span>
                <span className="detail-label">Wind</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

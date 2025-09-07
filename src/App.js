import { useState } from 'react';
import WeatherCard from './components/WeatherCard';
import SearchBar from './components/SearchBar';
import useWeather from './hooks/useWeather';


function App() {
  const [city, setCity] = useState("");
  const {weather,loading,error} = useWeather(city);
  const [retryCount, setRetryCount] = useState(0);


  const handleRetry = () => {
    setRetryCount(retryCount + 1);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={setCity} disabled={loading}/>

      {loading && <p>Loading weather for {city}...</p>}
      {!loading && error && (
        <div>
          <p style={{ color: 'red' }}>Error: {error}</p>
          <button onClick={handleRetry}>Retry</button>
        </div>
      )}  
      {!loading && !error && weather && (
          <WeatherCard location={weather.name} temp={weather.main.temp} />
      )}
      {!loading && !error && !weather && <p> Search for a city to see the weather.</p>}

    </div>
  );
}
export default App;
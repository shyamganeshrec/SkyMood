import React, { useState } from 'react';
import "./App.css";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [quote, setQuote] = useState("");

  const apiKey = "016a73eb254e4371396c1d04ffb0bbc4";

  const getWeather = async () => {
    if (!city) return;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );
    const data = await res.json();

    if (data.cod !== 200) return;

  const temp = data.main.temp;
  setWeather(`${temp} °C | ${data.weather[0].main}`);

  let bg = "/download.webp";

  if (temp >= 30) {
    bg = "/hot.jpg";
  } else if (temp >= 20) {
    bg = "/warm_1.jpg";
  } else {
    bg = "/cold.jpg";
  }

  document.body.style.backgroundImage = `url(${bg})`;
};
const getQuote = async () => {
  const res = await fetch("https://api.adviceslip.com/advice");
  const data = await res.json();
  setQuote(data.slip.advice);
};


  return (
    <div className="app">
      <h1>Weather App 🌤️</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <div className="result">{weather}</div>
      <button onClick={getWeather}>Get Weather</button>

      
      <div className="quote"> 💫 {quote}</div>

      <button onClick={getQuote}>Life Quote</button>

      
    </div>
  );
};

export default App;


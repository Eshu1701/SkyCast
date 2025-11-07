import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { red } from '@mui/material/colors';

const SearchBox = ({ updateinfo }) => {
  const API_Url = "https://api.openweathermap.org/data/2.5/weather";
  const Key_Url = "f22d7f0468f7f42e5f902606e9b29d3d";

  const [city, setCity] = useState("");
  let [error,setError]=useState(false);

  const getWeatherInfo = async () => {
    try {
      const response = await fetch(`${API_Url}?q=${city}&appid=${Key_Url}&units=metric`);
      if (!response.ok) {
        throw new Error("City not found or invalid API key");
      }

      const jsonResponse = await response.json();
      console.log("Weather Data:", jsonResponse);

      const weatherData = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelslike: jsonResponse.main.feels_like, // ✅ match InfoBox
        weather: jsonResponse.weather[0].description, // ✅ match InfoBox
      };

      return weatherData;

    } catch (error) {
     setError(true);
      
    }
  };

  const Handlechange = (evt) => {
    setCity(evt.target.value);
  };

  const Handlesubmit = async (evt) => {
    evt.preventDefault();
    const newinfo = await getWeatherInfo();
    if (newinfo) {
      updateinfo(newinfo);
    }
    setCity("");
  };

  return (
    <div className='searchBox'>
      <h2>Weather App</h2>
      <form onSubmit={Handlesubmit}>
        <TextField
          id="outlined-basic"
          label="Enter City"
          variant="outlined"
          required
          value={city}
          onChange={Handlechange}
        />
        <br /><br />
        <Button variant="contained" type="submit">Search</Button>
        {error &&<p style={{color:"red"}}> No Such Place in our API</p> }
      </form>
    </div>
  );
};

export default SearchBox;

import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react';

export default function WeatherApp(){
    const [weatherInfo,setweatherInfo] = useState({
     city:"Delhi",
    feelslike : 22.24,
    temp:25.05,
    tempMin:25.05,
    tempMax:25.05,
    humidity:47,
   weather:"haze",
    });

    let updateinfo = (newinfo) => {
        setweatherInfo(newinfo);
    }

    return(
        <div>
            <SearchBox updateinfo={updateinfo}/>
            <InfoBox Info= {weatherInfo}/>
        </div>
    );
}
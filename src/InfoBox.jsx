import { Card } from '@mui/material';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';



export default function InfoBox({ Info }) {
  const IMG_URL = "https://tse2.mm.bing.net/th/id/OIP.UvVDXuco-IPAoXCqteeKmgHaE8?pid=Api&P=0&h=180";
  const HOT_Url = "https://tse3.mm.bing.net/th/id/OIP.oAZoO9wNovpXl5YrddyujQHaE8?pid=Api&P=0&h=180";
  const COLD_Url = "https://tse2.mm.bing.net/th/id/OIP.iDQzBuY_MAllX6rCFoZLJwHaD6?pid=Api&P=0&h=180";
  const RAIN_Url = "http://media-cache-ec0.pinimg.com/originals/df/51/80/df51804a05fe7d9ce61fb868f5e759d7.jpg";



  return (
    <div className="container">
      <Card sx={{ maxWidth: 375, margin: '20px auto', boxShadow: 3 }}>
        <CardMedia
          sx={{ height: 170 }}
          image={Info.humidity>80?RAIN_Url : Info.temp>15?HOT_Url:COLD_Url}
          title="Weather Image"
        />
        <CardContent>
          <Typography gutterBottom variant="h5"  component="div" textAlign={"center"}>
            {Info.city }{
              Info.humidity>80?( < ThunderstormIcon/>) : Info.temp > 15 ? (< WbSunnyIcon/>) : (<AcUnitIcon/>)
            }
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.primary' }}  textAlign={"center"}  component={"span"}>
            <p>Temperature = {Info.temp}°C</p>
            <p>Humidity = {Info.humidity}%</p>
            <p>Min Temp = {Info.tempMin}°C</p>
            <p>Max Temp = {Info.tempMax}°C</p>
            <p>
              The weather can be described as <i>{Info.weather}</i> and feels like {Info.feelslike}°C.
            </p>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

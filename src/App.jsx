import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import LowBar from "./components/LowBar";

const App = () => {

  const [city, setcity] = useState("")
  const [lat, setlat] = useState(0)
  const [lon, setlon] = useState(0)
  const [temp, settemp] = useState(0)
  const [weather, setweather] = useState("")
  const [sunRise, setsunRise] = useState("")
  const [visibility, setvisibility] = useState(0)
  const [wind, setwind] = useState(0)
  const [iconSrc, seticonSrc] = useState("")
  const [country, setcountry] = useState("")
  const [error, setError] = useState("")

  const GetData=async (countryValue = "Kathmandu") =>{
    try{
    const APIKEY = import.meta.env.VITE_WEATHER_API_KEY   
    const response =await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${countryValue}&appid=${APIKEY}&units=metric`)
    let time = response.data.sys.sunrise 
    let timeZone = response.data.timezone
    let sunriseTime = new Date((time + timeZone)*1000).toLocaleTimeString("en-US",{
      hour:"2-digit",
      minute:"2-digit",
      timeZone:"UTC",
    })

    let visibilityInKm = (response.data.visibility)/1000

    let icon = response.data.weather[0].icon
    let iconData = `https://openweathermap.org/img/wn/${icon}@2x.png`

    setcity(response.data.name)
    setlat(response.data.coord.lat)
    setlon(response.data.coord.lon)
    settemp(response.data.main.temp)
    setweather(response.data.weather[0].main)
    setsunRise(sunriseTime)
    setvisibility(visibilityInKm)
    setwind(response.data.wind.speed)
    seticonSrc(iconData)
    setError("")
  }
  catch(err){
    setcity("No city Found")
    if(err.response?.status==404){
      setError("City not found")
    }
    else{
      setError("Try Again?")
    }
  }
  }

  useEffect(()=>{
    GetData()
  },[])

  return (
    <div className="flex items-center justify-center">
    <div className="h-screen w-1/2 rounded-2xl text-white bg-[#313745]">
      <div className="h-[80vh] font-oswald flex items-center flex-col w-full">
        <Header setcountry={setcountry} city={city} lat={lat} lon={lon} onSearch={GetData}/>

        {error ? (<p>{error}</p>) : ( 
          <>
            <Body pic={iconSrc}/>
            <Footer temp={temp} weather={weather}/> 
          </>) }
      </div>
      <LowBar sunrise={sunRise} visibility={visibility} wind={wind}/>
    </div>
    </div>
  );
};

export default App;

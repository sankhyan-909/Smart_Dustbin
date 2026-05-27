import {
  useEffect,
  useState,
} from "react";

import Navbar from "../components/Navbar";

const Location = () => {

  const [darkMode,setDarkMode] =
  useState(false);

  const [latitude,setLatitude] =
  useState(30.877917737116316);

  const [longitude,setLongitude] =
  useState(76.87356075819528);

  const [locationName,setLocationName] =
  useState("Chitkara University, Baddi");

  const [binLevel,setBinLevel] =
  useState(84.7);

  const [alert,setAlert] =
  useState("System Normal");

  /* =========================
     LIVE DEVICE LOCATION
  ========================= */

  useEffect(()=>{

    if(
      navigator.geolocation
    ){

      navigator.geolocation
      .getCurrentPosition(

        (position)=>{

          setLatitude(
            position.coords.latitude
          );

          setLongitude(
            position.coords.longitude
          );

        },

        (error)=>{

          console.log(
            "Location Error:",
            error
          );

        }

      );

    }

  },[]);

  return (

    <div
      className={
        darkMode
        ? "page-container dark"
        : "page-container"
      }
    >

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* PAGE TOP */}

      <div className="page-top">

        <h1 className="page-title">
          Live Smart Bin Location
        </h1>

        <div className="live-badge">
          LIVE TRACKING
        </div>

      </div>

      {/* LOCATION CARD */}

      <div className="location-page-card">

        {/* TOP INFO */}

        <div className="location-header">

          <div>

            <h2>
              📍 {locationName}
            </h2>

            <p>
              Real-Time Smart Waste Monitoring
            </p>

          </div>

          <div className="location-status">

           

            <p>
              {alert}
            </p>

          </div>

        </div>

        {/* LIVE COORDINATES */}

        <div className="coords-box">

          <div className="coord-item">

            <span>
              Latitude
            </span>

            <h3>
              {latitude}
            </h3>

          </div>

          <div className="coord-item">

            <span>
              Longitude
            </span>

            <h3>
              {longitude}
            </h3>

          </div>

        </div>

        {/* GOOGLE MAP */}

        <iframe
          title="Smart Bin Map"
          width="100%"
          height="500"
          style={{
            border:"0",
            borderRadius:"24px",
            marginTop:"25px"
          }}
          loading="lazy"
          allowFullScreen
          src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`}
        ></iframe>

      </div>

    </div>

  );

};

export default Location;
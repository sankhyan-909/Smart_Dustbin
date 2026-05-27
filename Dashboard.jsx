import {
  Bell,
  User,
} from "lucide-react";

import {
  useEffect,
  useState,
  useRef,
} from "react";

import {
  ref,
  onValue,
} from "firebase/database";

import {
  database,
} from "../firebase";

import {
  Link,
} from "react-router-dom";

import toast from "react-hot-toast";

const Dashboard = () => {

  /* =========================
     STATES
  ========================= */

  const [time,setTime] =
  useState("");

  const [darkMode,setDarkMode] =
  useState(false);

  const [binLevel,setBinLevel] =
  useState(0);

  const [temperature,setTemperature] =
  useState(0);

  const [humidity,setHumidity] =
  useState(0);

  const [gasLevel,setGasLevel] =
  useState(0);

  const [alert,setAlert] =
  useState("System Normal");

  const [objectStatus,setObjectStatus] =
  useState("No Object");

  const [aiPrediction,setAiPrediction] =
  useState("Plastic Bottle");

  const [confidence,setConfidence] =
  useState("98");

  /* LOCATION */

  const [latitude,setLatitude] =
  useState(30.7333);

  const [longitude,setLongitude] =
  useState(76.7794);

  const [locationName,setLocationName] =
  useState("Chitkara University");

  /* ALERT CONTROL */

  const previousAlert =
  useRef("");

  /* =========================
     LIVE CLOCK
  ========================= */

  useEffect(()=>{

    const interval =
    setInterval(()=>{

      setTime(
        new Date()
        .toLocaleTimeString()
      );

    },1000);

    return ()=>clearInterval(interval);

  },[]);

  /* =========================
     FIREBASE DATA
  ========================= */

  useEffect(()=>{

    const smartbinRef =
    ref(database,"smartbin");

    onValue(
      smartbinRef,
      (snapshot)=>{

        const data =
        snapshot.val();

        if(data){

          const liveBinLevel =
          data.liveBin?.level || 0;

          const liveGasLevel =
          data.gasLevel || 0;

          const liveTemp =
          data.temperature || 0;

          const liveHumidity =
          data.humidity || 0;

          const liveAlert =
          data.alert || "System Normal";

          /* UPDATE STATES */

          setBinLevel(
            Number(
              liveBinLevel.toFixed(1)
            )
          );

          setGasLevel(
            liveGasLevel
          );

          setTemperature(
            Number(
              liveTemp.toFixed(1)
            )
          );

          setHumidity(
            Number(
              liveHumidity.toFixed(1)
            )
          );

          setAlert(
            liveAlert
          );

          setObjectStatus(
            data.objectStatus ||
            "No Object"
          );

          setAiPrediction(
            data.prediction ||
            "Plastic Bottle"
          );

          setConfidence(
            data.confidence ||
            "98"
          );

          /* LOCATION */

          setLatitude(
            data.location?.lat ||
            30.7333
          );

          setLongitude(
            data.location?.lng ||
            76.7794
          );

          setLocationName(
            data.location?.name ||
            "Chitkara University"
          );

          /* =====================================
             ALERT SYSTEM
          ===================================== */

          if(
            liveAlert !==
            previousAlert.current
          ){

            previousAlert.current =
            liveAlert;

            if(
              liveAlert ===
              "Overflow Detected"
            ){

              toast.error(
                "🚨 Bin Overflow Detected!"
              );

            }

            else if(
              liveAlert ===
              "Gas Leakage Warning"
            ){

              toast.error(
                "☣ Gas Leakage Warning!"
              );

            }

          }

        }

      }
    );

  },[]);

  return (

    <div
      className={
        darkMode
        ? "dashboard-page dark"
        : "dashboard-page"
      }
    >

      <div className="dashboard-shell">

        {/* NAVBAR */}

        <nav className="navbar">

          <div className="logo">
            SmartBin
          </div>

          <div className="nav-links">

            <Link
              to="/"
              className="active-nav"
            >
              Dashboard
            </Link>

            <Link to="/aidetection">
              AI Detection
            </Link>

            <Link to="/smartbins">
              Smart Bins
            </Link>

            <Link to="/analytics">
              Analytics
            </Link>

            <Link to="/alerts">
              Alerts
            </Link>

            <Link to="/settings">
              Settings
            </Link>

            <Link to="/location">
              Location
            </Link>

          </div>

          <div className="nav-right">

            <button
              className="dark-btn"
              onClick={()=>
                setDarkMode(!darkMode)
              }
            >

              {
                darkMode
                ? "☀️ Light"
                : "🌙 Dark"
              }

            </button>

            <div
              className="icon-box"
              onClick={()=>{

                if(
                  alert ===
                  "System Normal"
                ){

                  toast.success(
                    "✅ No New Alerts"
                  );

                }

                else{

                  toast.error(
                    `🚨 ${alert}`
                  );

                }

              }}
            >

              <Bell size={18}/>

            </div>

            <div
              className="icon-box"
              onClick={()=>{

                toast(
                  "👨‍💻 Admin: SmartBin Operator"
                );

              }}
            >

              <User size={18}/>

            </div>

          </div>

        </nav>

        {/* HERO */}

        <div className="hero-section">

          <div>

            <h1 className="hero-title">
              Dashboard Overview
            </h1>

            <p className="hero-subtitle">
              Smart Waste Monitoring System
            </p>

          </div>

          <div className="live-clock">

            <h2>
              {time}
            </h2>

            <p>
              LIVE TIME
            </p>

          </div>

        </div>

        {/* STATUS CARDS */}

        <div className="live-status-grid">

          {/* TOTAL */}

          <div className="live-status-card">

            <div className="status-icon purple">
              🗑️
            </div>

            <div>

              <p className="status-label">
                TOTAL BINS
              </p>

              <h1 className="status-value">
                1
              </h1>

              <p className="mini-status">
                Connected Smart Bin
              </p>

            </div>

          </div>

          {/* ACTIVE */}

          <div className="live-status-card">

            <div className="status-icon green">
              ⚡
            </div>

            <div>

              <p className="status-label">
                ACTIVE BIN
              </p>

              <h1 className="status-value">

                {
                  binLevel < 95
                  ? "1"
                  : "0"
                }

              </h1>

              <p className="mini-status">

                {
                  binLevel < 95
                  ? "Operating Normally"
                  : "Inactive"
                }

              </p>

            </div>

          </div>

          {/* FULL */}

          <div className="live-status-card">

            <div className="status-icon orange">
              🚨
            </div>

            <div>

              <p className="status-label">
                FULL BINS
              </p>

              <h1 className="status-value">

                {
                  alert ===
                  "Overflow Detected"
                  ? "1"
                  : "0"
                }

              </h1>

              <p className="mini-status">

                {
                  alert ===
                  "Overflow Detected"
                  ? "Overflow Risk"
                  : "No Full Bin"
                }

              </p>

            </div>

          </div>

          {/* ALERT */}

          <div className="live-status-card">

            <div className="status-icon red">
              🔔
            </div>

            <div>

              <p className="status-label">
                ALERTS
              </p>

              <h1 className="status-value">

                {
                  alert ===
                  "System Normal"
                  ? "0"
                  : "1"
                }

              </h1>

              <p className="mini-status">

                {
                  alert ===
                  "System Normal"
                  ? "No Active Alert"
                  : alert
                }

              </p>

            </div>

          </div>

        </div>

        {/* LOCATION MAP */}

        <div className="location-map-card">

          <div className="map-top">

            <div>

              <h2>
                📍 Smart Bin Location
              </h2>

              <p>
                {locationName}
              </p>

            </div>

            <div className="live-badge">
              LIVE LOCATION
            </div>

          </div>

          <iframe
            title="Smart Bin Map"
            width="100%"
            height="320"
            style={{
              border:"0",
              borderRadius:"24px",
              marginTop:"20px"
            }}
            loading="lazy"
            allowFullScreen
            src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
          ></iframe>

        </div>

        {/* SENSOR GRAPH */}

        <div className="sensor-graph-card">

          <div className="graph-top">

            <h2>
              ⚡ Sensor Telemetry
            </h2>

            <span>
              LIVE
            </span>

          </div>

          <div className="graph-wrapper">

            {/* BIN */}

            <div className="graph-item">

              <div className="graph-info">

                <h3>
                  Bin Level
                </h3>

                <p>
                  {binLevel}%
                </p>

              </div>

              <div className="graph-bar-bg">

                <div
                  className="graph-bar blue-bar"
                  style={{
                    width:`${binLevel}%`
                  }}
                ></div>

              </div>

            </div>

            {/* GAS */}

            <div className="graph-item">

              <div className="graph-info">

                <h3>
                  Gas Level
                </h3>

                <p>
                  {gasLevel}
                </p>

              </div>

              <div className="graph-bar-bg">

                <div
                  className="graph-bar purple-bar"
                  style={{
                    width:`${
                      Math.min(
                        gasLevel / 10,
                        100
                      )
                    }%`
                  }}
                ></div>

              </div>

            </div>

            {/* TEMP */}

            <div className="graph-item">

              <div className="graph-info">

                <h3>
                  Temperature
                </h3>

                <p>
                  {temperature}°C
                </p>

              </div>

              <div className="graph-bar-bg">

                <div
                  className="graph-bar orange-bar"
                  style={{
                    width:`${temperature * 2}%`
                  }}
                ></div>

              </div>

            </div>

            {/* HUMIDITY */}

            <div className="graph-item">

              <div className="graph-info">

                <h3>
                  Humidity
                </h3>

                <p>
                  {humidity}%
                </p>

              </div>

              <div className="graph-bar-bg">

                <div
                  className="graph-bar green-bar"
                  style={{
                    width:`${humidity}%`
                  }}
                ></div>

              </div>

            </div>

          </div>

        </div>

        {/* CAMERA + ALERT */}

        <div className="camera-section">

          {/* AI CARD */}

          <div className="camera-card">

            <div className="camera-top">

              <h2>
                AI Camera Monitor
              </h2>

              <span className="camera-live">
                LIVE AI
              </span>

            </div>

            <div className="camera-preview">

              <img
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b"
                alt=""
              />

              <div className="camera-overlay">

                <div className="ai-live-badge">
                  ● AI ACTIVE
                </div>

                <h2>
                  {aiPrediction}
                </h2>

                <p>
                  Confidence:
                  {confidence}%
                </p>

                <div className="confidence-bar-bg">

                  <div
                    className="confidence-bar"
                    style={{
                      width:`${confidence}%`
                    }}
                  ></div>

                </div>

                <div className="ai-status-grid">

                  <div className="ai-stat-box">

                    <span>
                      Detection
                    </span>

                    <h3>
                      {objectStatus}
                    </h3>

                  </div>

                  <div className="ai-stat-box">

                    <span>
                      Alert
                    </span>

                    <h3>
                      {alert}
                    </h3>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* ALERT CARD */}

          <div className="main-alert-small">

            <div className="alert-small-top">

              <h2>
                Smart Alert
              </h2>

              <div className="alert-pulse"></div>

            </div>

            <h1>
              {alert}
            </h1>

            <p>
              {objectStatus}
            </p>

          </div>

        </div>

      </div>

    </div>

  );

};

export default Dashboard;
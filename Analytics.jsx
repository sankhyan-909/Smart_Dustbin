import {
  useEffect,
  useState,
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

const Analytics = () => {

  /* =========================
     STATES
  ========================= */

  const [binLevel,setBinLevel] =
  useState(0);

  const [gasLevel,setGasLevel] =
  useState(0);

  const [temperature,setTemperature] =
  useState(0);

  const [humidity,setHumidity] =
  useState(0);

  const [alert,setAlert] =
  useState("System Normal");

  /* =========================
     FIREBASE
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

          setBinLevel(
            Number(
              (
                data.liveBin?.level || 0
              ).toFixed(1)
            )
          );

          setGasLevel(
            data.gasLevel || 0
          );

          setTemperature(
            Number(
              (
                data.temperature || 0
              ).toFixed(1)
            )
          );

          setHumidity(
            Number(
              (
                data.humidity || 0
              ).toFixed(1)
            )
          );

          setAlert(
            data.alert ||
            "System Normal"
          );

        }

      }
    );

  },[]);

  return (

    <div className="dashboard-page">

      <div className="dashboard-shell">

        {/* NAVBAR */}

        <nav className="navbar">

          <div className="logo">
            SmartBin
          </div>

          <div className="nav-links">

            <Link to="/">
              Dashboard
            </Link>

            <Link to="/aidetection">
              AI Detection
            </Link>

            <Link to="/smartbins">
              Smart Bins
            </Link>

            <Link
              to="/analytics"
              className="active-nav"
            >
              Analytics
            </Link>

            <Link to="/alerts">
              Alerts
            </Link>

            <Link to="/settings">
              Settings
            </Link>

          </div>

        </nav>

        {/* HEADER */}

        <div className="hero-section">

          <div>

            <h1 className="hero-title">
              Analytics Overview
            </h1>

            <p className="hero-subtitle">
              Live Smart Bin Insights
            </p>

          </div>

        </div>

        {/* ANALYTICS CARDS */}

        <div className="live-status-grid">

          {/* BIN LEVEL */}

          <div className="live-status-card">

            <div className="status-icon purple">
              🗑️
            </div>

            <div>

              <p className="status-label">
                BIN LEVEL
              </p>

              <h1 className="status-value">
                {binLevel}%
              </h1>

              <p className="mini-status">
                Live Fill Percentage
              </p>

            </div>

          </div>

          {/* GAS */}

          <div className="live-status-card">

            <div className="status-icon green">
              ☣️
            </div>

            <div>

              <p className="status-label">
                GAS LEVEL
              </p>

              <h1 className="status-value">
                {gasLevel}
              </h1>

              <p className="mini-status">
                MQ135 Live Data
              </p>

            </div>

          </div>

          {/* TEMP */}

          <div className="live-status-card">

            <div className="status-icon orange">
              🌡️
            </div>

            <div>

              <p className="status-label">
                TEMPERATURE
              </p>

              <h1 className="status-value">
                {temperature}°C
              </h1>

              <p className="mini-status">
                DHT11 Sensor
              </p>

            </div>

          </div>

          {/* HUMIDITY */}

          <div className="live-status-card">

            <div className="status-icon red">
              💧
            </div>

            <div>

              <p className="status-label">
                HUMIDITY
              </p>

              <h1 className="status-value">
                {humidity}%
              </h1>

              <p className="mini-status">
                Live Environment Data
              </p>

            </div>

          </div>

        </div>

        {/* LIVE CHART */}

        <div className="sensor-graph-card">

          <div className="graph-top">

            <h2>
              📊 Realtime Bin Analysis
            </h2>

            <span>
              LIVE
            </span>

          </div>

          <div className="graph-wrapper">

            {/* BIN LEVEL */}

            <div className="graph-item">

              <div className="graph-info">

                <h3>
                  Bin Fill Level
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
                  Gas Emission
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

        {/* ALERT */}

        <div className="main-alert-small">

          <div className="alert-small-top">

            <h2>
              System Alert
            </h2>

            <div className="alert-pulse"></div>

          </div>

          <h1>
            {alert}
          </h1>

          <p>
            Realtime Monitoring Active
          </p>

        </div>

      </div>

    </div>

  );

};

export default Analytics;
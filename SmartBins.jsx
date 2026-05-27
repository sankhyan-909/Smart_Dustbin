import {
  useEffect,
  useState,
} from "react";

import {
  ref,
  onValue,
  set,
  remove,
} from "firebase/database";

import {
  database,
} from "../firebase";

import Navbar from "../components/Navbar";

const SmartBins = () => {

  const [darkMode,setDarkMode] =
  useState(false);

  /* LIVE BIN */

  const [binLevel,setBinLevel] =
  useState(0);

  const [binStatus,setBinStatus] =
  useState("Normal");

  const [temperature,setTemperature] =
  useState(0);

  const [humidity,setHumidity] =
  useState(0);

  const [gasLevel,setGasLevel] =
  useState(0);

  const [alert,setAlert] =
  useState("System Normal");

  /* MANUAL BINS */

  const [bins,setBins] =
  useState([]);

  const [binName,setBinName] =
  useState("");

  const [binLocation,setBinLocation] =
  useState("");

  /* =========================
     LIVE SMART BIN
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

          setBinStatus(
            data.liveBin?.status ||
            "Normal"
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

          setGasLevel(
            data.gasLevel || 0
          );

          setAlert(
            data.alert ||
            "System Normal"
          );

        }

      }
    );

  },[]);

  /* =========================
     LOAD MANUAL BINS
  ========================= */

  useEffect(()=>{

    const binsRef =
    ref(database,"bins");

    onValue(
      binsRef,
      (snapshot)=>{

        const data =
        snapshot.val();

        if(data){

          const loadedBins =
          Object.entries(data).map(
            ([key,value])=>({

              id:key,
              ...value,

            })
          );

          setBins(loadedBins);

        }else{

          setBins([]);

        }

      }
    );

  },[]);

  /* =========================
     ADD BIN
  ========================= */

  const addBin = () => {

    if(
      !binName ||
      !binLocation
    ){
      return;
    }

    const newBin = {

      name:binName,
      location:binLocation,
      level:0,
      status:"Normal",

    };

    set(

      ref(
        database,
        `bins/${Date.now()}`
      ),

      newBin

    );

    setBinName("");
    setBinLocation("");

  };

  /* =========================
     DELETE BIN
  ========================= */

  const deleteBin = (id) => {

    remove(
      ref(database,`bins/${id}`)
    );

  };

  return (

    <div
      className={
        darkMode
        ? "page-container dark"
        : "page-container"
      }
    >

      {/* NAVBAR */}

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* PAGE TOP */}

      <div className="page-top">

        <h1 className="page-title">
          Smart Bins
        </h1>

        <button
          className="add-bin-btn"
          onClick={addBin}
        >
          + Add Bin
        </button>

      </div>

      {/* ADD BIN FORM */}

      <div className="bin-form">

        <input
          type="text"
          placeholder="Bin Name"
          value={binName}
          onChange={(e)=>
            setBinName(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Location"
          value={binLocation}
          onChange={(e)=>
            setBinLocation(
              e.target.value
            )
          }
        />

      </div>

      {/* LIVE BIN */}

      <div className="smart-bin-card-live">

        <div className="bin-live-left">

          <div className="bin-icon-big">
            🗑️
          </div>

          <div>

            <h2>
              SmartBin-01
            </h2>

            <p>
              Chitkara University Campus
            </p>

          </div>

        </div>

        <div className="bin-live-right">

          <h1>
            {binLevel}%
          </h1>

          <p>
            {binStatus}
          </p>

        </div>

      </div>

      {/* SENSOR GRID */}

      <div className="bin-sensor-grid">

        <div className="sensor-card">

          <h2>
            🌡 Temperature
          </h2>

          <h1>
            {temperature}°C
          </h1>

        </div>

        <div className="sensor-card">

          <h2>
            💧 Humidity
          </h2>

          <h1>
            {humidity}%
          </h1>

        </div>

        <div className="sensor-card">

          <h2>
            ☣ Gas Level
          </h2>

          <h1>
            {gasLevel}
          </h1>

        </div>

        <div className="sensor-card">

          <h2>
            🚨 Alert
          </h2>

          <h1>
            {alert}
          </h1>

        </div>

      </div>

      {/* EXTRA BINS */}

      <div className="smart-bin-list">

        {
          bins.map((bin)=>(

            <div
              className="smart-bin-card"
              key={bin.id}
            >

              <div>

                <h2>
                  {bin.name}
                </h2>

                <p>
                  {bin.location}
                </p>

              </div>

              <div className="bin-right">

                <h1>
                  {bin.level}%
                </h1>

                <p>
                  {bin.status}
                </p>

                <button
                  className="delete-btn"
                  onClick={()=>
                    deleteBin(bin.id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );

};

export default SmartBins;
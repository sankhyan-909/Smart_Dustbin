import {
  useEffect,
  useState,
} from "react";

import {
  ref,
  set,
  onValue,
} from "firebase/database";

import {
  database,
} from "../firebase";

import Navbar from "../components/Navbar";

const Settings = () => {

  const [darkMode,setDarkMode] =
  useState(false);

  const [notifications,setNotifications] =
  useState(true);

  const [aiEnabled,setAiEnabled] =
  useState(true);

  const [threshold,setThreshold] =
  useState(85);

  const [gasThreshold,setGasThreshold] =
  useState(700);

  /* =========================
     LOAD SETTINGS
  ========================= */

  useEffect(()=>{

    const settingsRef =
    ref(database,"settings");

    onValue(
      settingsRef,
      (snapshot)=>{

        const data =
        snapshot.val();

        if(data){

          setNotifications(
            data.notifications
          );

          setAiEnabled(
            data.aiEnabled
          );

          setThreshold(
            data.binThreshold
          );

          setGasThreshold(
            data.gasThreshold
          );

        }

      }
    );

  },[]);

  /* =========================
     SAVE SETTINGS
  ========================= */

  const saveSettings = () => {

    set(
      ref(database,"settings"),
      {

        notifications:
        notifications,

        aiEnabled:
        aiEnabled,

        binThreshold:
        threshold,

        gasThreshold:
        gasThreshold,

      }
    );

    alert(
      "Settings Saved!"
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

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="page-top">

        <h1 className="page-title">
          Settings
        </h1>

        <button
          className="save-btn"
          onClick={saveSettings}
        >
          Save Settings
        </button>

      </div>

      {/* SETTINGS GRID */}

      <div className="settings-advanced-grid">

        {/* NOTIFICATION */}

        <div className="advanced-setting-card">

          <div className="setting-header">

            <div>

              <h2>
                Notifications
              </h2>

              <p>
                Enable smart alerts.
              </p>

            </div>

            <div
              className={
                notifications
                ? "toggle active-toggle"
                : "toggle"
              }
              onClick={()=>
                setNotifications(
                  !notifications
                )
              }
            >

              <div className="toggle-circle"></div>

            </div>

          </div>

        </div>

        {/* AI */}

        <div className="advanced-setting-card">

          <div className="setting-header">

            <div>

              <h2>
                AI Detection
              </h2>

              <p>
                Smart waste classification.
              </p>

            </div>

            <div
              className={
                aiEnabled
                ? "toggle active-toggle"
                : "toggle"
              }
              onClick={()=>
                setAiEnabled(
                  !aiEnabled
                )
              }
            >

              <div className="toggle-circle"></div>

            </div>

          </div>

        </div>

        {/* BIN THRESHOLD */}

        <div className="advanced-setting-card">

          <h2>
            Bin Threshold
          </h2>

          <p>
            {threshold}%
          </p>

          <input
            type="range"
            min="50"
            max="100"
            value={threshold}
            onChange={(e)=>
              setThreshold(
                parseInt(
                  e.target.value
                )
              )
            }
            className="slider"
          />

        </div>

        {/* GAS THRESHOLD */}

        <div className="advanced-setting-card">

          <h2>
            Gas Threshold
          </h2>

          <p>
            {gasThreshold}
          </p>

          <input
            type="range"
            min="300"
            max="1000"
            value={gasThreshold}
            onChange={(e)=>
              setGasThreshold(
                parseInt(
                  e.target.value
                )
              )
            }
            className="slider"
          />

        </div>

      </div>

    </div>

  );

};

export default Settings;
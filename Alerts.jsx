import {
  useEffect,
  useState,
} from "react";

import {
  ref,
  onValue,
  set,
} from "firebase/database";

import {
  database,
} from "../firebase";

import Navbar from "../components/Navbar";

const Alerts = () => {

  const [darkMode,setDarkMode] =
  useState(false);

  const [alert,setAlert] =
  useState("");

  const [active,setActive] =
  useState(false);

  useEffect(()=>{

    const alertRef =
    ref(database,"alerts");

    onValue(
      alertRef,
      (snapshot)=>{

        const data =
        snapshot.val();

        if(data){

          setAlert(
            data.currentAlert || ""
          );

          setActive(
            data.active || false
          );

        }

      }
    );

  },[]);

  /* RESOLVE ALERT */

  const resolveAlert = () => {

    set(
      ref(database,"alerts"),
      {

        currentAlert:"",
        active:false,

      }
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
          Alerts
        </h1>

      </div>

      {

        active ? (

          <div className="main-alert-card">

            <h1>
              🚨 {alert}
            </h1>

            <p>
              SmartBin requires attention.
            </p>

            <button
              className="resolve-btn"
              onClick={resolveAlert}
            >
              Resolve Alert
            </button>

          </div>

        ) : (

          <div className="main-alert-card">

            <h1>
              ✅ No Active Alerts
            </h1>

            <p>
              SmartBin system normal.
            </p>

          </div>

        )

      }

    </div>

  );

};

export default Alerts;
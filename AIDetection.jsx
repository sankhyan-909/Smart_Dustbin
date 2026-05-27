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

import Navbar from "../components/Navbar";

const AIDetection = () => {

  /* =========================
     STATES
  ========================= */

  const [darkMode,setDarkMode] =
  useState(false);

  const [prediction,setPrediction] =
  useState("Plastic Bottle");

  const [confidence,setConfidence] =
  useState(98);

  const [wasteType,setWasteType] =
  useState("Recyclable Waste");

  const [activity,setActivity] =
  useState([]);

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

          const detected =
          data.prediction ||
          "Plastic Bottle";

          const conf =
          parseInt(
            data.confidence || 98
          );

          setPrediction(
            detected
          );

          setConfidence(
            conf
          );

          /* =========================
             WASTE TYPE
          ========================= */

          let detectedWaste =
          "General Waste";

          if(
            detected.includes(
              "Plastic"
            )
          ){

            detectedWaste =
            "Recyclable Waste";

          }

          else if(
            detected.includes(
              "Food"
            )
          ){

            detectedWaste =
            "Organic Waste";

          }

          else if(
            detected.includes(
              "Metal"
            )
          ){

            detectedWaste =
            "Metal Waste";

          }

          setWasteType(
            detectedWaste
          );

          /* =========================
             ACTIVITY FEED
          ========================= */

          setActivity([

            {
              id:1,
              title:
              "AI scanned object",
              value:detected,
            },

            {
              id:2,
              title:
              "Confidence Level",
              value:`${conf}%`,
            },

            {
              id:3,
              title:
              "Waste Category",
              value:detectedWaste,
            },

          ]);

        }

      }
    );

  },[]);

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
          AI Detection
        </h1>

        <div className="live-badge">
          LIVE AI MODEL
        </div>

      </div>

      {/* MAIN GRID */}

      <div className="ai-grid">

        {/* LEFT CARD */}

        <div className="ai-main-card">

          <div className="camera-preview">

            <img
              src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b"
              alt="AI Detection"
            />

            <div className="camera-overlay">

              <div className="ai-live-badge">
                ● AI ACTIVE
              </div>

              <h2>
                {prediction}
              </h2>

              <p>
                {wasteType}
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div className="ai-side-panel">

          {/* CONFIDENCE */}

          <div className="ai-stat-card">

            <h2>
              AI Confidence
            </h2>

            <h1>
              {confidence}%
            </h1>

            <div className="confidence-bar-bg">

              <div
                className="confidence-bar"
                style={{
                  width:`${confidence}%`
                }}
              ></div>

            </div>

          </div>

          {/* CATEGORY */}

          <div className="ai-stat-card">

            <h2>
              Waste Type
            </h2>

            <h1>
              {wasteType}
            </h1>

            <p>
              Smart AI classification running live.
            </p>

          </div>

          {/* LIVE STATUS */}

          <div className="ai-stat-card">

            <h2>
              AI Status
            </h2>

            <h1>
              ONLINE
            </h1>

            <p>
              YOLOv8 Detection Active
            </p>

          </div>

        </div>

      </div>

      {/* ACTIVITY FEED */}

      <div className="activity-feed">

        <h2>
          AI Activity Feed
        </h2>

        <div className="activity-list">

          {
            activity.map((item)=>{

              return(

                <div
                  key={item.id}
                  className="activity-item"
                >

                  <div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      Live AI update
                    </p>

                  </div>

                  <span>
                    {item.value}
                  </span>

                </div>

              )

            })
          }

        </div>

      </div>

    </div>

  );

};

export default AIDetection;
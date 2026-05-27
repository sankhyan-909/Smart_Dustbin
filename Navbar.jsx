import {
  Bell,
  User,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import toast from "react-hot-toast";

const Navbar = ({
  darkMode,
  setDarkMode
}) => {

  const location =
  useLocation();

  return (

    <nav className="navbar">

      <div className="logo">
        SmartBin AI
      </div>

      <div className="nav-links">

        <Link
          to="/"
          className={
            location.pathname === "/"
            ? "active-nav"
            : ""
          }
        >
          Dashboard
        </Link>

        <Link
          to="/aidetection"
          className={
            location.pathname === "/aidetection"
            ? "active-nav"
            : ""
          }
        >
          AI Detection
        </Link>

        <Link
          to="/smartbins"
          className={
            location.pathname === "/smartbins"
            ? "active-nav"
            : ""
          }
        >
          Smart Bins
        </Link>

        <Link
          to="/analytics"
          className={
            location.pathname === "/analytics"
            ? "active-nav"
            : ""
          }
        >
          Analytics
        </Link>

        <Link
          to="/alerts"
          className={
            location.pathname === "/alerts"
            ? "active-nav"
            : ""
          }
        >
          Alerts
        </Link>

        <Link
          to="/location"
          className={
            location.pathname === "/location"
            ? "active-nav"
            : ""
          }
        >
          Location
        </Link>

        <Link
          to="/settings"
          className={
            location.pathname === "/settings"
            ? "active-nav"
            : ""
          }
        >
          Settings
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

            toast.success(
              "✅ SmartBin System Active"
            );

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

  );

};

export default Navbar;
import {
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";

import SmartBins from "./pages/SmartBins";

import Analytics from "./pages/Analytics";

import Alerts from "./pages/Alerts";

import AIDetection from "./pages/AIDetection";

import Settings from "./pages/Settings";

import Location from "./pages/Location";

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Dashboard />}
      />

      <Route
        path="/smartbins"
        element={<SmartBins />}
      />

      <Route
        path="/analytics"
        element={<Analytics />}
      />

      <Route
        path="/alerts"
        element={<Alerts />}
      />

      <Route
        path="/aidetection"
        element={<AIDetection />}
      />

      <Route
        path="/settings"
        element={<Settings />}
      />

      <Route
       path="/location"
       element={<Location />}
       />

    </Routes>

  );

}

export default App;
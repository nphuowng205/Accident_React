import Label from "./components/Label";
import Accident from "./components/Accident";
import Home from "./components/Home";
import Info from "./components/Info";
import Setting from "./components/Setting";
import Login from "./components/Login";
import { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("Info");

  const renderTabContent = () => {
    switch (activeTab) {
      case "home":
        return <Home />;
      case "info":
        return <Info onLogout={() => setIsLoggedIn(false)} />;
      case "accident":
        return <Accident />;
      case "setting":
        return <Setting />;
      default:
        return <Info />;
    }
  };
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="main">
      <div className="conten-left">
        <Label setActiveTab={setActiveTab} />
      </div>
      <div className="content-right">{renderTabContent()}</div>
    </div>
  );
}

export default App;

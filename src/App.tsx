// src/App.tsx (CORRECTED IMPORTS AND COMPONENT USAGE)

import { useState } from "react";
import GeneralInfo from "./pages/GeneralInfo.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
// 🚨 FIX 1: Changed import path to match your file structure (Feedback.tsx)
import Feedback from "./pages/Feedback.tsx"; 
// 🚨 FIX 2: Changed import path to match typical component location (src/components/Footer.tsx)
import Footer from "./pages/Footer.tsx"; 

// 🚨 NEW: Import the logo image (Path assumed correct based on your previous step)
import RentweeLogo from "./assets/rentwee-logo.png"; 

// Navbar component definition
function Navbar({ screen, setScreen }: { screen: number, setScreen: (s: number) => void }) {
  const getScreenName = (s: number) => {
    switch(s) {
      case 1: return "General Info";
      case 2: return "Privacy Policy";
      case 3: return "Feedback";
      default: return "";
    }
  }

  return (
    <nav className="navbar">
      <div className="nav-inner">
        
        {/* UPDATED: Using a div for the logo to hold both image and text */}
        <div className="logo-container"> 
          <img src={RentweeLogo} alt="Rentwee Logo" className="logo-img" />
          <h1 className="logo">Rentwee</h1>
        </div>
        
        <div className="nav-links">
          {[1, 2, 3].map((s) => (
            <button 
              key={s} 
              className={screen === s ? "active" : ""} 
              onClick={() => setScreen(s)}
            >
              {getScreenName(s)}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  const [screen, setScreen] = useState<number>(1);

  return (
    <div className="app">
      <Navbar screen={screen} setScreen={setScreen} />
      <div className="site-content">
        {screen === 1 && <GeneralInfo />}
        {screen === 2 && <PrivacyPolicy />}
        {/* 🚨 UPDATED: Use the imported component name 'Feedback' */}
        {screen === 3 && <Feedback />} 
      </div>
      <Footer />
    </div>
  );
}
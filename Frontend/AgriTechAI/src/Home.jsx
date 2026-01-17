import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import priceImg from "./assets/crop_price.png";
import diseaseImg from "./assets/crop_desease.webp";
import communityImg from "./assets/dash_board.png";
import chatbotImg from "./assets/chat_bot.jpg";

const Home = () => {
  const [lang, setLang] = useState("english");
  const [isOpen, setIsOpen] = useState(false);

  const content = {
    english: {
      nav: ["Home", "Community", "Prediction", "Disease", "About"],
      heroH1: "Smart Farming for a Better Future",
      heroP:
        "Predict prices, determine prices, and inform profits with our AI-driven agricultural tools.",
      explore: "Explore More",
      f1T: "Future Crop Price Prediction",
      f1D: "Leverage AI-driven insights to predict future prices, helping you get better returns.",
      f2T: "Advanced Crop Disease Detection",
      f2D: "Connect with farmers, share advice, and discuss problems with experts worldwide.",
      f3T: "Farmer Community Dashboard",
      f3D: "Share your farming journey and help others in the agricultural community.",
      f4T: "Automated Farm Chatbot",
      f4D: "Get instant answers to your farming queries 24/7 with our AI Chatbot.",
      login: "Login / Sign Up",
    },
    hindi: {
      nav: ["होम", "समुदाय", "पूर्वानुमान", "रोग", "हमारे बारे में"],
      heroH1: "बेहतर भविष्य के लिए स्मार्ट खेती",
      heroP:
        "हमारे AI-संचालित कृषि उपकरणों के साथ कीमतों का पूर्वानुमान लगाएं और लाभ बढ़ाएं।",
      explore: "और जानें",
      f1T: "फसल मूल्य पूर्वानुमान",
      f1D: "बेहतर रिटर्न प्राप्त करने के लिए भविष्य की कीमतों का अनुमान लगाने हेतु AI का उपयोग करें।",
      f2T: "उन्नत फसल रोग पहचान",
      f2D: "किसानों से जुड़ें, सलाह साझा करें और विशेषज्ञों के साथ समस्याओं पर चर्चा करें।",
      f3T: "किसान समुदाय डैशबोर्ड",
      f3D: "अपनी खेती की यात्रा साझा करें और कृषि समुदाय में दूसरों की मदद करें।",
      f4T: "स्वचालित फार्म चैटबॉट",
      f4D: "हमारे AI चैटबॉट के साथ अपने खेती के सवालों के तुरंत उत्तर 24/7 प्राप्त करें।",
      login: "लॉगिन / साइन अप",
    },
    marathi: {
      nav: ["होम", "समुदाय", "अंदाज", "रोग", "आमच्याबद्दल"],
      heroH1: "चांगल्या भविष्यासाठी स्मार्ट शेती",
      heroP:
        "आमच्या AI-आधारित कृषी साधनांसह किमतींचा अंदाज लावा आणि नफा मिळवा.",
      explore: "अधिक माहिती",
      f1T: "भविष्यातील पीक किंमत अंदाज",
      f1D: "चांगला परतावा मिळवण्यासाठी भविष्यातील किमतींचा अंदाज घेण्यास AI मदत करते.",
      f2T: "प्रगत पीक रोग शोध",
      f2D: "शेतकऱ्यांशी जोडा, सल्ला शेअर करा आणि जगभरातील तज्ञांशी चर्चा करा.",
      f3T: "शेतकरी समुदाय डॅशबोर्ड",
      f3D: "तुमचा शेतीचा प्रवास शेअर करा आणि कृषी समुदायातील इतरांना मदत करा.",
      f4T: "स्वयंचलित फार्म चॅटबॉट",
      f4D: "आमच्या AI चॅटबॉटसह तुमच्या शेतीच्या प्रश्नांची उत्तरे 24/7 त्वरित मिळवा.",
      login: "लॉगिन / साइन अप",
    },
  };

  const t = content[lang];

  const featureData = [
    { id: 1, title: t.f1T, desc: t.f1D, img: priceImg, reverse: false },
    { id: 2, title: t.f2T, desc: t.f2D, img: diseaseImg, reverse: true },
    { id: 3, title: t.f3T, desc: t.f3D, img: communityImg, reverse: false },
    { id: 4, title: t.f4T, desc: t.f4D, img: chatbotImg, reverse: true },
  ];

  return (
    <div className="home-page">
      {/* 1. Navbar */}
     {/* 1. Navbar */}
      <nav className="nav-section">
        <div className="logo-area">
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '1.5rem' }}>🌿</span>
            <span className="logo-text">AgriSmart</span>
          </Link>
        </div>

        <ul className={`nav-links ${isOpen ? "mobile-active" : ""}`}>
          <li><Link to="/">{t.nav[0]}</Link></li>
          <li><Link to="/community">{t.nav[1]}</Link></li>
          <li><Link to="/prediction">{t.nav[2]}</Link></li>
          <li><Link to="/disease">{t.nav[3]}</Link></li>
          <li><Link to="/about">{t.nav[4]}</Link></li>
          
          <li className="lang-selector-container">
            <select 
              className="lang-dropdown" 
              onChange={(e) => setLang(e.target.value)} 
              value={lang}
            >
              <option value="english">English</option>
              <option value="hindi">हिन्दी</option>
              <option value="marathi">मराठी</option>
            </select>
          </li>
        </ul>

        <div className="nav-auth">
          <button className="login-btn">{t.login}</button>
          <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <div className="hero-container">
        <div className="hero-banner">
          <h1>{t.heroH1}</h1>
          <p>{t.heroP}</p>
          <button className="explore-btn">{t.explore}</button>
        </div>
      </div>

      {/* 3. Feature Section */}
      <div className="features-container">
        {featureData.map((item) => (
          <div
            key={item.id}
            className="feature-card"
            style={{ flexDirection: item.reverse ? "row-reverse" : "row" }}
          >
            <div className="feature-image-box">
              <img src={item.img} alt={item.title} />
            </div>

            <div className="feature-info">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button className="feature-action-btn">{t.explore}</button>
            </div>
          </div>
        ))}{" "}
        {/* FIXED: The closing brackets for map were missing here */}
      </div>

      <div className="chatbot-bubble">🤖</div>

      <footer>
        <p>AgriSmart Agricultural Project © 2026</p>
      </footer>
    </div>
  );
};

export default Home;

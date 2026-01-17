import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Community.css';

// Asset Imports
import userPostImg from './assets/dash_board.png'; 
import expertImg from './assets/crop_desease.webp';

const Community = () => {
  const [lang, setLang] = useState("english");
  const [postText, setPostText] = useState("");

  const content = {
    english: {
      back: "← Back to Home",
      title: "Community",
      topics: ["🌾 All Feed", "🐛 Pest Control", "💰 Market Prices", "🚜 Machinery", "🌱 Organic Farming"],
      placeholder: "Ask a question or share a tip with fellow farmers...",
      postBtn: "Post",
      trends: "Trends for you",
      expertStatus: "Expert Online 🟢",
      expertMsg: "Dr. Rajesh is available for live chat on Pest Control.",
      postActions: ["Likes", "Comments", "Share"]
    },
    hindi: {
      back: "← होम पर वापस जाएं",
      title: "समुदाय",
      topics: ["🌾 सभी फीड", "🐛 कीट नियंत्रण", "💰 बाजार भाव", "🚜 मशीनरी", "🌱 जैविक खेती"],
      placeholder: "साथी किसानों से सवाल पूछें या सुझाव साझा करें...",
      postBtn: "पोस्ट करें",
      trends: "आपके लिए रुझान",
      expertStatus: "विशेषज्ञ ऑनलाइन 🟢",
      expertMsg: "डॉ. राजेश कीट नियंत्रण पर लाइव चैट के लिए उपलब्ध हैं।",
      postActions: ["पसंद", "कमेंट", "शेयर"]
    },
    marathi: {
      back: "← होमवर परत जा",
      title: "समुदाय",
      topics: ["🌾 सर्व फीड", "🐛 कीड नियंत्रण", "💰 बाजार भाव", "🚜 यंत्रसामग्री", "🌱 सेंद्रिय शेती"],
      placeholder: "सहकारी शेतकऱ्यांना प्रश्न विचारा किंवा माहिती शेअर करा...",
      postBtn: "पोस्ट करा",
      trends: "तुमच्यासाठी ट्रेंड्स",
      expertStatus: "तज्ञ ऑनलाइन 🟢",
      expertMsg: "डॉ. राजेश कीड नियंत्रणावर थेट चॅटसाठी उपलब्ध आहेत.",
      postActions: ["लाईक्स", "कमेंट", "शेअर"]
    }
  };

  const t = content[lang];

  // Mock Data (In tomorrow's session, this will come from the Backend/Database)
  const posts = [
    {
      id: 1,
      user: "Suresh Patil",
      time: "2 hours ago",
      text: "My wheat crop is showing yellow spots. Any suggestions from experts?",
      image: userPostImg,
      likes: 24,
      comments: 5
    },
    {
      id: 2,
      user: "Dr. Anjali Sharma",
      time: "5 hours ago",
      text: "Friendly reminder: The weather forecast shows heavy rain next week. Ensure proper drainage!",
      image: expertImg,
      likes: 89,
      comments: 12
    }
  ];

  return (
    <div className="community-container">
      {/* 1. Left Sidebar */}
      <aside className="comm-sidebar">
        <Link to="/" className="back-link">
          {t.back}
        </Link>
        
        <div className="lang-switcher-comm">
          <select onChange={(e) => setLang(e.target.value)} value={lang}>
            <option value="english">English</option>
            <option value="hindi">हिन्दी</option>
            <option value="marathi">मराठी</option>
          </select>
        </div>

        <h3 style={{ marginTop: '20px' }}>{t.title}</h3>
        <ul>
          {t.topics.map((topic, index) => (
            <li key={index}>{topic}</li>
          ))}
        </ul>
      </aside>

      {/* 2. Middle Section - Feed */}
      <main className="comm-feed">
        <div className="create-post">
          <div className="post-input-wrapper">
            <div className="user-avatar">JD</div>
            <textarea 
              placeholder={t.placeholder}
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
            />
          </div>
          <div className="post-actions">
            <button className="action-btn">📷 Photo</button>
            <button className="action-btn">🎥 Video</button>
            <button className="signup-btn" style={{padding: '8px 25px'}}>{t.postBtn}</button>
          </div>
        </div>

        {posts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <div className="post-user-info">
                <h4>{post.user}</h4>
                <span>{post.time}</span>
              </div>
              <button className="more-btn">•••</button>
            </div>
            <div className="post-content">
              <p>{post.text}</p>
            </div>
            {post.image && <img src={post.image} className="post-media" alt="Post content" />}
            <div className="post-stats">
              <button className="action-btn">👍 {post.likes} {t.postActions[0]}</button>
              <button className="action-btn">💬 {post.comments} {t.postActions[1]}</button>
              <button className="action-btn">📤 {t.postActions[2]}</button>
            </div>
          </div>
        ))}
      </main>

      {/* 3. Right Sidebar */}
      <aside className="comm-stats">
        <h3>{t.trends}</h3>
        <div style={{marginTop: '15px'}}>
          <p><b>#MonsoonTips</b><br/><small>1.2k posts</small></p>
          <hr className="divider"/>
          <p><b>#WheatPrices</b><br/><small>850 posts</small></p>
          <hr className="divider"/>
          <p><b>#OrganicFertilizer</b><br/><small>500 posts</small></p>
        </div>
        
        <div className="expert-box">
          <h4>{t.expertStatus}</h4>
          <p>{t.expertMsg}</p>
        </div>
      </aside>
    </div>
  );
};

export default Community;
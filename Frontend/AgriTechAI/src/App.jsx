import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Community from "./Community.jsx";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Path "/" shows the Home page */}
          <Route path="/" element={<Home />} />

          {/* Path "/community" shows the Dashboard */}
          <Route path="/community" element={<Community />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import './App.css';

function App() {
  return (
    <div className="container">
      
      {/* HEADER */}
      <div className="header">
        <div className="header-spacer"></div>
        
        <div className="header-center-group">
          <div className="name-box">Calvin Jared</div>
          <div className="name-box">Quiambao</div>
        </div>

        <div className="header-spacer"></div>
      </div>

      {/* BODY */}
      <div className="body">
        <div className="body-left"></div>
        
        <div className="body-right-stack">
          <div className="body-right-item"></div>
          <div className="body-right-item"></div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <div className="footer-spacer"></div>
        
        <div className="footer-text-box">C-PEITEL3 LAB</div>
        <div className="footer-text-box">IT3B</div>

        <div className="footer-spacer"></div>
      </div>

    </div>
  );
}

export default App;
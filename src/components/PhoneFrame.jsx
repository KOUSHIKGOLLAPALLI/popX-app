import React from 'react';
import './PhoneFrame.css';

const PhoneFrame = ({ children }) => {
  return (
    <div className="phone-frame-wrapper">
      <div className="phone-frame">
        <div className="phone-notch"></div>
        <div className="phone-content">{children}</div>
      </div>
    </div>
  );
};

export default PhoneFrame;
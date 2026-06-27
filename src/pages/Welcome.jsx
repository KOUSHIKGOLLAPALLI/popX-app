import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Welcome.css';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to PopX</h1>
        <p className="welcome-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        
        <div className="welcome-buttons">
          <Button 
            fullWidth 
            onClick={() => navigate('/signup')}
          >
            Create Account
          </Button>
          
          <Button 
            variant="secondary" 
            fullWidth 
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
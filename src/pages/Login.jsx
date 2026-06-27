import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      // Pass user data to profile page
      navigate('/profile', { 
        state: { 
          fullName: 'Marry Doe',
          email: email 
        } 
      });
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="login-container">
      <h1 className="login-title">Signin to your<br />PopX account</h1>
      <p className="login-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <form onSubmit={handleLogin} className="login-form">
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-input"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-input"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <Button type="submit" fullWidth>
          Login
        </Button>
      </form>
    </div>
  );
};

export default Login;
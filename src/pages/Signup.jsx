import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRadioChange = (value) => {
    setFormData(prev => ({
      ...prev,
      isAgency: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.fullName && formData.phone && formData.email && formData.password) {
      // Pass user data to profile page
      navigate('/profile', { 
        state: { 
          fullName: formData.fullName,
          email: formData.email 
        } 
      });
    } else {
      alert('Please fill in all required fields (*)');
    }
  };

  return (
    <div className="signup-container">
      <h1 className="signup-title">Create your<br />PopX account</h1>

      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-group">
          <label className="form-label">Full Name*</label>
          <input
            type="text"
            name="fullName"
            className="form-input"
            placeholder="Enter full name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Phone number*</label>
          <input
            type="tel"
            name="phone"
            className="form-input"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email address*</label>
          <input
            type="email"
            name="email"
            className="form-input"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password *</label>
          <input
            type="password"
            name="password"
            className="form-input"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Company name</label>
          <input
            type="text"
            name="company"
            className="form-input"
            placeholder="Enter company name"
            value={formData.company}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Are you an Agency?</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={formData.isAgency === true}
                onChange={() => handleRadioChange(true)}
              />
              Yes
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={formData.isAgency === false}
                onChange={() => handleRadioChange(false)}
              />
              No
            </label>
          </div>
        </div>

        <Button type="submit" fullWidth>
          Create Account
        </Button>
      </form>
    </div>
  );
};

export default Signup;
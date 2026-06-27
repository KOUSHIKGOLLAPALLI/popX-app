import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PhoneFrame from './components/PhoneFrame';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';

function App() {
  return (
    <BrowserRouter>
      <PhoneFrame>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </PhoneFrame>
    </BrowserRouter>
  );
}

export default App;
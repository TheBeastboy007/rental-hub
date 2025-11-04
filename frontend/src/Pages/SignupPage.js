// src/Pages/SignupPage.js
import React, { useState } from 'react';
import axios from 'axios';

function SignupPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', vehicleType: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/signup', formData);
      alert(`Registered: ${res.data.user.name}`);
      localStorage.setItem('token', res.data.token);
    } catch (err) {
      alert('Signup failed: ' + err.response?.data?.message);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Signup</h2>
      <form onSubmit={handleSignup}>
        <div className="mb-3">
          <label>Name</label>
          <input type="text" className="form-control" name="name" required onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input type="email" className="form-control" name="email" required onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" name="password" required onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label>Vehicle Type</label>
          <input type="text" className="form-control" name="vehicleType" onChange={handleChange} />
        </div>
        <button className="btn btn-success">Sign Up</button>
      </form>
    </div>
  );
}

export default SignupPage;
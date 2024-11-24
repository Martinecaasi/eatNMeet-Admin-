import React, { useState, useContext } from 'react';
import { MainContext } from '../context/mainContext';
import { useNavigate } from 'react-router-dom';
import "../styles/login.css"; 
import Footer from '../components/footer';
import { LoginUser } from '../api';

export default function Login() {
  const { login } = useContext<any>(MainContext);
  const navigate = useNavigate(); 
  const [credentials, setCredentials] = useState({

    email: '',
    password: ''
  });
  const [error, setError] = useState<string | null>(null);

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log('Submitting form...', credentials);
  
    try {
      const response = await LoginUser('Users/Login', credentials.email, credentials.password);
      console.log('API Response:', response);
  
      if (response) {
        if (response.email === 'Admin1@gmail.com' && response.password === 'Admin1') {
          console.log('Admin login successful');
          alert('Welcome, Admin!');
          navigate('/AdminTable');
        } else {
          console.log('User login successful');
          alert('Welcome!');
          navigate('/UserPage');
        }
      } 
    } catch (error) {
      console.error('Error logging in:', error);
      alert('Login Failed. Please Try Again');
    }
  }
  

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={credentials.email}
          onChange={handleInputChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={credentials.password}
          onChange={handleInputChange}
          required
        />

        {error && <p className="error-message">{error}</p>}

        <button type="submit">Login</button>
      </form>
      <div className='loginfooter'>
      <Footer/>
      </div>
    </div>
  );
}

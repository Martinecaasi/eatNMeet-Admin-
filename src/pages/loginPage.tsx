import React, { useState, useContext } from 'react';
import { MainContext } from '../context /mainContext';
import { useNavigate } from 'react-router-dom';
import "../styles/login.css"; 

export default function Login() {
  const { loginUser } = useContext<any>(MainContext); 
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

    const response = await loginUser(credentials);
    if (response.success) {
      navigate('/UserPage');
    } else {
      setError('Invalid email or password');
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
    </div>
  );
}

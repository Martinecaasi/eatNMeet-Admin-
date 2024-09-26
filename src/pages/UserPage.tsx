import React, { useContext } from 'react';
import '../styles/userPage.css'; 
import { MainContext } from '../context/mainContext'; 
import Footer from '../components/footer';



export default function UserPage() {
  const { currentUser} = useContext<any>(MainContext);

  return (
    <div className="container">
      <h1 className="welcome-text">Welcome Back</h1>
      <h2 className="user-name">{currentUser?.user_firstName}!</h2>

      <div className="buttons-container">
        <button className="action-button">Edit Info</button>
        <button className="action-button">Add Event</button>
        <button className="action-button">Edit Event</button>
        <button className="action-button">My Events</button>
        <button className="action-button">Receipts</button>
      </div>

      <Footer/>
    </div>
  );
}

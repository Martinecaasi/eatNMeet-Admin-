import React, { useContext, useState } from 'react';
import { MainContext } from '../context/mainContext';
import Footer from '../components/footer';
import "../styles/register.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

export default function Register() {
  const { registerUser, cities } = useContext<any>(MainContext);

  const [user, setUser] = useState({
    user_Id: '',
    user_lastName: '',
    user_firstName: '',
    user_email: '',
    user_password: '',
    user_birthdate: new Date().toISOString().substring(0, 10),
    user_image: '',
    user_phoneNumber: '',
    user_allergies: '',
    user_kosher: '',
  });

  const [address, setAddress] = useState({
    city: '',
    street_Name: '',
    street_Num: '',
    appartment_Num: '',
    appartment_Floor: '',
  });

  function handleUserChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  }

  function handleAddressChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setAddress((prevAddress) => ({
      ...prevAddress,
      [name]: value,
    }));
  }

  const handleUserChangeDate = (newDate: string) => {
    setUser((prevUser: any) => ({
      ...prevUser,
      user_birthdate: newDate,
    }));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const addressWithNumbers = {
        ...address,
        street_Num: Number(address.street_Num),
        appartment_Num: Number(address.appartment_Num),
        appartment_Floor: Number(address.appartment_Floor),
      };

      const userWithAddress = {
        ...user,
        user_id: Number(user.user_Id),
        user_address: addressWithNumbers,
        user_birthdate: new Date(user.user_birthdate),
      };

      console.log('User with Address:', userWithAddress);

      const response = await registerUser(userWithAddress);

      if (response) {
        console.log('User Registered:', response);
        alert('Registration Successful!');
        setUser({
          user_Id: '',
          user_lastName: '',
          user_firstName: '',
          user_email: '',
          user_password: '',
          user_birthdate: new Date().toISOString().substring(0, 10),
          user_image: '',
          user_phoneNumber: '',
          user_allergies: '',
          user_kosher: '',
        });
        setAddress({
          city: '',
          street_Name: '',
          street_Num: '',
          appartment_Num: '',
          appartment_Floor: '',
        });
      } else {
        console.error('Error during user registration');
      }
    } catch (error) {
      console.error('Error during submission:', error);
    }
  }

  const handleBackClick = () => {
    window.history.back();
  };

  return (
    <div className="register-container">
      <button onClick={handleBackClick} className="back-button" aria-label="Go Back">
        <FontAwesomeIcon icon={faArrowLeft} />
      </button>
      <form className="register-form" onSubmit={handleSubmit}>
        <h2 className="register-title">Registration</h2>
        <div className="form-grid">
          <input
            className="register-input"
            type="text"
            name="user_Id"
            placeholder="ID"
            onChange={handleUserChange}
          />
          <input
            className="register-input"
            type="text"
            name="user_firstName"
            placeholder="First Name"
            onChange={handleUserChange}
          />
          <input
            className="register-input"
            type="text"
            name="user_lastName"
            placeholder="Last Name"
            onChange={handleUserChange}
          />
          <input
            className="register-input"
            type="email"
            name="user_email"
            placeholder="Email"
            onChange={handleUserChange}
          />
          <input
            className="register-input"
            type="password"
            name="user_password"
            placeholder="Password"
            onChange={handleUserChange}
          />
          <input
            className="register-input"
            type="date"
            name="user_birthdate"
            value={user.user_birthdate}
            onChange={(e) => handleUserChangeDate(e.target.value)}
          />
          <input
            className="register-input"
            type="text"
            name="user_image"
            placeholder="Image URL"
            onChange={handleUserChange}
          />
          <input
            className="register-input"
            type="text"
            name="user_phoneNumber"
            placeholder="Phone Number"
            onChange={handleUserChange}
          />
          <input
            className="register-input"
            type="text"
            name="user_allergies"
            placeholder="Allergies"
            onChange={handleUserChange}
          />

          <select className="register-input" name="user_kosher" onChange={handleUserChange}>
            <option value="">Select Kosher Status</option>
            <option value="kosher">Kosher</option>
            <option value="non-kosher">Non-Kosher</option>
          </select>

          <select className="register-input" name="city" value={address.city} onChange={handleAddressChange}>
            <option value="">Select City</option>
            {cities.map((city: any, index: any) => (
              <option key={index} value={city}>{city}</option>
            ))}
          </select>

          <input
            className="register-input"
            type="text"
            name="street_Name"
            placeholder="Street Name"
            onChange={handleAddressChange}
          />
          <input
            className="register-input"
            type="text"
            name="street_Num"
            placeholder="Street Number"
            onChange={handleAddressChange}
          />
          <input
            className="register-input"
            type="text"
            name="appartment_Num"
            placeholder="Apartment Number"
            onChange={handleAddressChange}
          />
          <input
            className="register-input"
            type="text"
            name="appartment_Floor"
            placeholder="Floor"
            onChange={handleAddressChange}
          />
        </div>
        <button type="submit" className="register-submit-button">Submit</button>
      </form>
      <div className="footer"><Footer /></div>
    </div>
  );
}

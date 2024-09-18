import React, { useContext, useState } from 'react';
import "../styles/register.css";
import { MainContext } from '../context /mainContext';

export default function Register() {
  const { registerUser } = useContext<any>(MainContext);

  const [user, setUser] = useState<any>({
    user_id: '',
    user_lastName: '',
    user_firstName: '',
    user_address: '',
    user_email: '',
    user_password: '',
    user_birthdate: new Date().toISOString().substring(0, 10),
    user_image: '',
    user_phoneNumber: '',
    user_allergies: '',
    user_kosher: '',
    user_reviews: ''
  });

  const [address, setAddress] = useState<any>({
    city: 'City',
    street_Name: 'Street Name',
    street_Num: '', // Use string initially, then convert to number
    appartment_Num: '',
    appartment_Floor: '',
  });

  function handleUserChange(e: React.ChangeEvent<HTMLInputElement> ) {
    const { name, value } = e.target;
    setUser((prevUser: any) => ({
      ...prevUser,
      [name]: value,
    }));
  }

  function handleAddressChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setAddress((prevAddress: any) => ({
      ...prevAddress,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Ensure the numeric fields are converted to numbers
    const addressWithNumbers = {
      ...address,
      street_Num: Number(address.street_Num),
      appartment_Num: Number(address.appartment_Num),
      appartment_Floor: Number(address.appartment_Floor),
    };

    const userWithAddress = {
      ...user,
      user_address: addressWithNumbers, // Ensure address is added here
      user_birthdate: new Date(user.user_birthdate), // Convert birthdate to Date object
    };

    console.log('User with Address:', userWithAddress); // Log the full object to verify

    const response = await registerUser(userWithAddress);

    if (response) {
      console.log('User Register:', response);
    } else {
      console.log('Error during user registration');
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>
        <input
          type="text"
          name="user_id"
          placeholder="Id Number"
          value={user.user_id}
          onChange={handleUserChange}
        />
        <input
          type="text"
          name="user_lastName"
          placeholder="Last Name"
          value={user.user_lastName}
          onChange={handleUserChange}
        />
        <input
          type="text"
          name="user_firstName"
          placeholder="First Name"
          value={user.user_firstName}
          onChange={handleUserChange}
        />
        <input
          type="email"
          name="user_email"
          placeholder="Email"
          value={user.user_email}
          onChange={handleUserChange}
        />
        <input
          type="password"
          name="user_password"
          placeholder="Password"
          value={user.user_password}
          onChange={handleUserChange}
        />
        <input
          type="date"
          name="user_birthdate"
          value={user.user_birthdate}
          onChange={handleUserChange}
        />
        <input
          type="text"
          name="user_image"
          placeholder="Image URL"
          value={user.user_image}
          onChange={handleUserChange}
        />
        <input
          type="text"
          name="user_phoneNumber"
          placeholder="Phone Number"
          value={user.user_phoneNumber}
          onChange={handleUserChange}
        />
        <input
          type="text"
          name="user_allergies"
          placeholder="Allergies"
          value={user.user_allergies}
          onChange={handleUserChange}
        />
        <select
          name="user_kosher"
          value={user.user_kosher}
          onChange={handleUserChange}
        >
          <option value="">Select Kosher Status</option>
          <option value="kosher">Kosher</option>
          <option value="non-kosher">Non-Kosher</option>
        </select>

        <h2>Address</h2>
        <input
          type="text"
          name="city"
          placeholder="City"
          value={address.city}
          onChange={handleAddressChange}
        />
        <input
          type="text"
          name="street_Name"
          placeholder="Street Name"
          value={address.street_Name}
          onChange={handleAddressChange}
        />
        <input
          type="text"
          name="street_Num"
          placeholder="Street Number"
          value={address.street_Num}
          onChange={handleAddressChange}
        />
        <input
          type="text"
          name="appartment_Num"
          placeholder="Appartment Number"
          value={address.appartment_Num}
          onChange={handleAddressChange}
        />
        <input
          type="text"
          name="appartment_Floor"
          placeholder="Floor"
          value={address.appartment_Floor}
          onChange={handleAddressChange}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

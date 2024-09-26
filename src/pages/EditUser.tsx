import React, { useContext, useState, useEffect } from 'react';
import "../styles/register.css";
import { MainContext } from '../context/mainContext';
import Footer from '../components/footer';

export default function EditUser({ _id }: { _id: string }) {
  const { getUser, updateUser } = useContext<any>(MainContext);

  const [user, setUser] = useState<any>({
    user_id: '',
    user_lstName: '',
    user_firstName: '',
    user_address: '',
    user_email: '',
    user_password: '',
    user_birthdate: new Date().toISOString().substring(0, 10),
    user_image: '',
    user_phoneNumber: '',
    user_allergies: '',
    user_kosher: '',
    user_about: '',
  });

  const [address, setAddress] = useState<any>({
    city: '',
    street_Name: '',
    street_Num: '',
    appartment_Num: '',
    appartment_Floor: '',
  });

  useEffect(() => {
    async function fetchUserData() {
      const existingUser = await getUser(_id);
      if (existingUser) {
        setUser(existingUser);
        setAddress(existingUser.user_address || {});
      }
    }
    fetchUserData();
  }, [_id]);

  function handleUserChange(e: React.ChangeEvent<HTMLInputElement>) {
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
  const handleUserChangeDate = (newDate: string) => {
    setUser((prevUser: any) => ({
      ...prevUser,
      user_birthdate: newDate, 
    }));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    const userWithDateObject = {
      ...user,
      user_birthdate: new Date(user.user_birthdate),
      user_address: address,
    };

    console.log('Updated User:', userWithDateObject);
    
    const response = await updateUser(_id, userWithDateObject);
    
    if (response) {
      console.log('User Updated:', response);
    } else {
      console.log('Error during user update');
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Edit User</h2>
        <input
          type="text"
          name="user_id"
          placeholder="Id Number"
          value={user.user_id}
          onChange={handleUserChange}
          disabled
        />
        <input
          type="text"
          name="user_lstName"
          placeholder="Last Name"
          value={user.user_lstName}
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
          value={user.user_birthdate ? new Date(user.user_birthdate).toISOString().substring(0, 10) : ""}
          max="2006-12-31"
          min="1960-01-01"
          onChange={(e) => handleUserChangeDate(e.target.value)}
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
        <input
          type="text"
          name="user_kosher"
          placeholder="Kosher"
          value={user.user_kosher}
          onChange={handleUserChange}
        />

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
        <button type="submit">Update User</button>
      </form>
      <Footer/>
    </div>
  );
}

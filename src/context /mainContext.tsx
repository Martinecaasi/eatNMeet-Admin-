import React from 'react';
import { createContext, useState } from 'react';
import {CreateUser,CreateEvent, GetUsers, UpdateUser, GetEvents, UpdateEvent,LogicalDeleteUser,DeleteUserPhisically,LogicalDeleteEvent,DeleteEventPhisically} from '../api.ts';
import { Address, user } from '../types/User';
import { Event } from '../types/Event.ts';

export const MainContext = createContext({});

export default function MainContextProvider({ children }: any) {
  const [users, setUsers] = useState<user[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  //Unique Costumer number
  const generateRandomCustomerNum = async (existingUsers: any[]): Promise<number> => {
    let customerNum=0;
    let isUnique = false;
  
    while (!isUnique) {
      customerNum = Math.floor(100000 + Math.random() * 900000); 
      isUnique = !existingUsers.some(user => user.customerNum === customerNum);
    }
  
    return customerNum;
  };

  //register
  async function registerUser(newUser: {
    user_id: number;
    user_lastName: string;
    user_firstName: string;
    user_email: string;
    user_password: string;
    user_birthdate: Date;
    user_image: string;
    user_phoneNumber: string;
    user_allergies: string;
    user_kosher: string;
    user_address: Address;
  }) {
    let validationErrors = {
      user_id: '',
      user_email: '',
      user_firstName: '',
      user_lastName: '',
      user_password: '',
      user_birthdate: '',
      user_image: '',
      user_phoneNumber: '',
      user_allergies: '',
      user_kosher: '',
      user_address: '',
    };
  
    const isValidId = (user_id: number) => user_id > 0 && user_id <= 999999999;
    const isValidEmail = (user_email: string) =>
      /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(user_email);
    const isValidFirstname = (user_firstName: string) =>
      user_firstName.length > 0 && user_firstName.length <= 20;
    const isValidLastname = (user_lastName: string) =>
      typeof user_lastName === 'string' && user_lastName.length > 0 && user_lastName.length <= 20;
    const isValidPassword = (user_password: string) =>
      user_password.length > 0 && user_password.length <= 12;
    const isValidBirthdate = (user_birthdate: Date) =>
      user_birthdate instanceof Date && !isNaN(user_birthdate.getTime());
    const isValidImage = (user_image: string) => user_image.length > 0;
    const isValidPhoneNumber = (user_phoneNumber: string) =>
      user_phoneNumber.length > 0 && user_phoneNumber.length <= 10;
    const isValidAllergies = (user_allergies: string) => user_allergies.length > 0;
    const isValidKosher = (user_kosher: string) => typeof user_kosher === 'string';
    const isValidAddress = (user_address: Address) =>
      user_address &&
      typeof user_address === 'object' &&
      user_address.city.length > 0 &&
      user_address.street_Name.length > 0 &&
      typeof user_address.street_Num === 'number' &&
      typeof user_address.appartment_Num === 'number' &&
      typeof user_address.appartment_Floor === 'number';
  
    if (!isValidId(newUser.user_id)) validationErrors.user_id = 'Invalid ID';
    if (!isValidEmail(newUser.user_email)) validationErrors.user_email = 'Invalid Email';
    if (!isValidFirstname(newUser.user_firstName)) validationErrors.user_firstName = 'Invalid First Name';
    if (!isValidLastname(newUser.user_lastName)) validationErrors.user_lastName = 'Invalid Last Name';
    if (!isValidPassword(newUser.user_password)) validationErrors.user_password = 'Invalid Password';
    if (!isValidBirthdate(newUser.user_birthdate)) validationErrors.user_birthdate = 'Invalid Birthdate';
    if (!isValidImage(newUser.user_image)) validationErrors.user_image = 'Invalid Image';
    if (!isValidPhoneNumber(newUser.user_phoneNumber)) validationErrors.user_phoneNumber = 'Invalid Phone Number';
    if (!isValidAllergies(newUser.user_allergies)) validationErrors.user_allergies = 'Invalid Allergies';
    if (!isValidKosher(newUser.user_kosher)) validationErrors.user_kosher = 'Invalid Kosher field';
    if (!isValidAddress(newUser.user_address)) validationErrors.user_address = 'Invalid Address';
  
    const hasErrors = Object.values(validationErrors).some(error => error !== '');
  
    if (hasErrors) {
      console.log('Validation failed:', validationErrors);
      alert(
        'Validation errors:\n' +
          Object.entries(validationErrors)
            .filter(([_, error]) => error)
            .map(([field, error]) => `${field}: ${error}`)
            .join('\n')
      );
      return null;
    }
  
    try {
      const existingUsers = await GetUsers('Users/getAll');
  
      const usersArray = Array.isArray(existingUsers) ? existingUsers : [];
  
      const userExists = usersArray.some(
        (user: { user_id: number; user_email: string }) =>
          user.user_id === newUser.user_id || user.user_email === newUser.user_email
      );
  
      if (userExists) {
        console.log('User with this Email or ID is already registered.');
        alert('User with this Email or ID is already registered.');
        return null;
      }
  
      const customerNum = await generateRandomCustomerNum(usersArray);
  
      const completeUser = {
        ...newUser,
        customerNum,
      };
  
      const response = await CreateUser('Users/Register', completeUser);
      setUsers((prevUsers: any[]) => [...prevUsers, { ...completeUser, _id: response._id }]);
      return response;
    } catch (error) {
      console.error('Error registering user:', error);
      return null;
    }
  }
  
  //Get User

  const getUser = async (_id: string) => {
    try {
      const user = await GetUsers(`users/${_id}`);
      return user;
    } catch (error) {
      console.error('Error fetching user:', error);
      return null;
    }
  };

  //update user details

  const updateUser = async (_id: string, updatedUser: {
    user_id: number;
    user_lastName: string;
    user_firstName: string;
    user_email: string;
    user_password: string;
    user_birthdate: Date;
    user_image: string;
    user_phoneNumber: string;
    user_allergies: string;
    user_kosher: string;
    user_address: Address;
  }) => {
    // אובייקט לשמירת תוצאות ה-validation
    let validationErrors = {
      user_id: '',
      user_email: '',
      user_firstName: '',
      user_lastName: '',
      user_password: '',
      user_birthdate: '',
      user_image: '',
      user_phoneNumber: '',
      user_allergies: '',
      user_kosher: '',
      user_address: '',
    };
  
    // פונקציות הבדיקה (כמו ב-registerUser)
    const isValidId = (user_id: number) => user_id > 0 && user_id <= 9;
    const isValidEmail = (user_email: string) =>
      /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(user_email);
    const isValidFirstname = (user_firstName: string) =>
      user_firstName.length > 0 && user_firstName.length <= 20;
    const isValidLastname = (user_lastName: string) =>
      typeof user_lastName === 'string' && user_lastName.length > 0 && user_lastName.length <= 20;
    
    const isValidPassword = (user_password: string) =>
      user_password.length > 0 && user_password.length <= 12;
    const isValidBirthdate = (user_birthdate: Date) =>
      user_birthdate instanceof Date && !isNaN(user_birthdate.getTime());
    const isValidImage = (user_image: string) => user_image.length > 0;
    const isValidPhoneNumber = (user_phoneNumber: string) =>
      user_phoneNumber.length > 0 && user_phoneNumber.length <= 10;
    const isValidAllergies = (user_allergies: string) => user_allergies.length > 0;
    const isValidKosher = (user_kosher: string) => typeof user_kosher === 'string';
    const isValidAddress = (user_address: Address) =>
      typeof user_address === 'object' &&
      user_address.city.length > 0 &&
      user_address.street_Name.length > 0 &&
      typeof user_address.street_Num === 'number' &&
      typeof user_address.appartment_Num === 'number' &&
      typeof user_address.appartment_Floor === 'number';
  
    // בדיקת כל שדה ועדכון שגיאות בהתאם
    if (!isValidId(updatedUser.user_id)) validationErrors.user_id = 'Invalid ID';
    if (!isValidEmail(updatedUser.user_email)) validationErrors.user_email = 'Invalid Email';
    if (!isValidFirstname(updatedUser.user_firstName)) validationErrors.user_firstName = 'Invalid First Name';
    if (!isValidLastname(updatedUser.user_lastName)) validationErrors.user_lastName = 'Invalid Last Name';
    if (!isValidPassword(updatedUser.user_password)) validationErrors.user_password = 'Invalid Password';
    if (!isValidBirthdate(updatedUser.user_birthdate)) validationErrors.user_birthdate = 'Invalid Birthdate';
    if (!isValidImage(updatedUser.user_image)) validationErrors.user_image = 'Invalid Image';
    if (!isValidPhoneNumber(updatedUser.user_phoneNumber)) validationErrors.user_phoneNumber = 'Invalid Phone Number';
    if (!isValidAllergies(updatedUser.user_allergies)) validationErrors.user_allergies = 'Invalid Allergies';
    if (!isValidKosher(updatedUser.user_kosher)) validationErrors.user_kosher = 'Invalid Kosher field';
    if (!isValidAddress(updatedUser.user_address)) validationErrors.user_address = 'Invalid Address';
  
    // בדיקת אם קיימות שגיאות
    const hasErrors = Object.values(validationErrors).some(error => error !== '');
  
    if (hasErrors) {
      // הצגת השגיאות
      console.log('Validation failed:', validationErrors);
      alert(
        'Validation errors:\n' +
          Object.entries(validationErrors)
            .filter(([field, error]) => error)
            .map(([field, error]) => `${field}: ${error}`)
            .join('\n')
      );
      return null;
    }
  
    try {
      const response = await UpdateUser(`users/${_id}`, updatedUser);
      setUsers((prevUsers) =>
        prevUsers.map((user) => (user._id === _id ? response : user))
      );
      return response;
    } catch (error) {
      console.error('Error updating user:', error);
      return null;
    }
  };
  

  const handleDeleteUser = async (_id: string) => {
    try {
      const response = await DeleteUserPhisically(_id);
      setUsers(prevUsers => prevUsers.filter(user => user._id !== _id)); 
      return response;
    } catch (error) {
      console.error('Error deleting user:', error);
      return { success: false, error };
    }
  };

  const handleLogicalDeleteUser = async (_id: string) => {
    try {
      const response = await LogicalDeleteUser(_id);
      setUsers(prevUsers =>
        prevUsers.map(user => (user._id === _id ? { ...user, isDeleted: true } : user))
      );
      return response;
    } catch (error) {
      console.error('Error logically deleting user:', error);
      return { success: false, error };
    }
  };


  //Make an Event 
  async function createEvent(newEvent: Event) {
    let validationErrors = {
      event_hostFName: '',
      event_hostLName: '',
      event_date: '',
      event_time: '',
      event_foodType: '',
      event_price: '',
      event_location: '',
    };
  
    const isValidHostName = (name: string) => name.length > 0 && name.length <= 20;
    const isValidDate = (event_date: Date) => event_date instanceof Date && !isNaN(event_date.getTime());
    const isValidTime = (event_time: string) => event_time.length > 0;
    const isValidFoodType = (foodType: string) => foodType.length > 0;
    const isValidPrice = (event_price: string | number) => typeof event_price === 'number' && event_price >= 0;
    const isValidLocation = (event_location: Address) =>
      typeof event_location === 'object' &&
      event_location.city.length > 0 &&
      event_location.street_Name.length > 0 &&
      typeof event_location.street_Num === 'number' &&
      typeof event_location.appartment_Num === 'number' &&
      typeof event_location.appartment_Floor === 'number';
  
    if (!isValidHostName(newEvent.event_hostFName)) validationErrors.event_hostFName = 'Invalid Host First Name';
    if (!isValidHostName(newEvent.event_hostLName)) validationErrors.event_hostLName = 'Invalid Host Last Name';
    if (!isValidDate(newEvent.event_date)) validationErrors.event_date = 'Invalid Date';
    if (!isValidTime(newEvent.event_time)) validationErrors.event_time = 'Invalid Time';
    if (!isValidFoodType(newEvent.event_foodType)) validationErrors.event_foodType = 'Invalid Food Type';
    if (!isValidPrice(newEvent.event_price)) validationErrors.event_price = 'Invalid Price';
    if (!isValidLocation(newEvent.event_location)) validationErrors.event_location = 'Invalid Location';
  
    const hasErrors = Object.values(validationErrors).some(error => error !== '');
  
    if (hasErrors) {
      console.log('Validation failed:', validationErrors);
      alert(
        'Validation errors:\n' +
          Object.entries(validationErrors)
            .filter(([field, error]) => error)
            .map(([field, error]) => `${field}: ${error}`)
            .join('\n')
      );
      return { success: false, error: 'Validation failed' };
    }
  
    const completeEvent = { ...newEvent };
  
    try {
      const response = await CreateEvent('events', newEvent);
      setEvents((prevEvents: any[]) => [...prevEvents, { ...completeEvent, _id: response._id }]);
      return response;
    } catch (error) {
      console.error('Error submitting event:', error);
      return { success: false, error: 'API request failed' };
    }
  }
  

 async function getEvent(_id: string) {
  try {
    const response = await GetEvents(`events/${_id}`);
    return response;
  } catch (error) {
    console.error('Error fetching event:', error);
    return null;
  }
}

async function updateEvent(_id: string, updatedEvent: Event) {
  let validationErrors = {
    event_hostFName: '',
    event_hostLName: '',
    event_date: '',
    event_time: '',
    event_foodType: '',
    event_price: '',
    event_location: '',
  };

  const isValidHostName = (name: string) => name.length > 0 && name.length <= 20;
  const isValidDate = (event_date: Date) => event_date instanceof Date && !isNaN(event_date.getTime());
  const isValidTime = (event_time: string) => event_time.length > 0;
  const isValidFoodType = (foodType: string) => foodType.length > 0;
  const isValidPrice = (event_price: string | number) => typeof event_price === 'number' && event_price >= 0;
  const isValidLocation = (event_location: Address) =>
    typeof event_location === 'object' &&
    event_location.city.length > 0 &&
    event_location.street_Name.length > 0 &&
    typeof event_location.street_Num === 'number' &&
    typeof event_location.appartment_Num === 'number' &&
    typeof event_location.appartment_Floor === 'number';

  if (!isValidHostName(updatedEvent.event_hostFName)) validationErrors.event_hostFName = 'Invalid Host First Name';
  if (!isValidHostName(updatedEvent.event_hostLName)) validationErrors.event_hostLName = 'Invalid Host Last Name';
  if (!isValidDate(updatedEvent.event_date)) validationErrors.event_date = 'Invalid Date';
  if (!isValidTime(updatedEvent.event_time)) validationErrors.event_time = 'Invalid Time';
  if (!isValidFoodType(updatedEvent.event_foodType)) validationErrors.event_foodType = 'Invalid Food Type';
  if (!isValidPrice(updatedEvent.event_price)) validationErrors.event_price = 'Invalid Price';
  if (!isValidLocation(updatedEvent.event_location)) validationErrors.event_location = 'Invalid Location';

  const hasErrors = Object.values(validationErrors).some(error => error !== '');

  if (hasErrors) {
    console.log('Validation failed:', validationErrors);
    alert(
      'Validation errors:\n' +
        Object.entries(validationErrors)
          .filter(([field, error]) => error)
          .map(([field, error]) => `${field}: ${error}`)
          .join('\n')
    );
    return { success: false, error: 'Validation failed' };
  }

  const completeEvent = { ...updatedEvent };

  try {
    const response = await UpdateEvent(`events/${_id}`, completeEvent);
    setEvents((prevEvents: any[]) =>
      prevEvents.map(event => (event._id === _id ? { ...response } : event))
    );
    return { success: true, data: response };
  } catch (error) {
    console.error('Error updating event:', error);
    return { success: false, error: 'API request failed' };
  }
}



const handleDeleteEvent = async (_id: string) => {
  try {
    const response = await DeleteEventPhisically(_id);
    setEvents(prevEvents => prevEvents.filter(event => event._id !== _id)); 
    return response;
  } catch (error) {
    console.error('Error deleting event:', error);
    return { success: false, error };
  }
};

const handleLogicalDeleteEvent = async (_id: string) => {
  try {
    const response = await LogicalDeleteEvent(_id);
    setEvents(prevEvents =>
      prevEvents.map(event => (event._id === _id ? { ...event, isDeleted: true } : event))
    ); 
    return response;
  } catch (error) {
    console.error('Error logically deleting event:', error);
    return { success: false, error };
  }
};

  


  return (
    <MainContext.Provider value={{ registerUser,updateUser,getUser, createEvent, getEvent, updateEvent, handleDeleteEvent, handleLogicalDeleteEvent,handleLogicalDeleteUser,handleDeleteUser}}>
      {children}
    </MainContext.Provider>
  );
}




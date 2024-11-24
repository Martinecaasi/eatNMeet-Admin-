import React, { useEffect } from 'react';
import { createContext, useState } from 'react';
import {
  CreateUser,
  CreateEvent,
  GetUsers,
  UpdateUser,
  GetEvents,
  UpdateEvent,
  LogicalDeleteUser,
  DeleteUserPhysically,
  LogicalDeleteEvent,
  DeleteEventPhysically,
  LoginUser,
  GetUsersEvents,        
  SearchEvents,
  GetEventsForNextWeek,
  GetUser
} from '../api.ts';
import { Address, user } from '../types/User.ts';
import { Event } from '../types/Event.ts';
import { Navigate } from 'react-router-dom';
import {router} from '../routes.tsx';

export const MainContext = createContext({});

export default function MainContextProvider({ children }: any) {
  const [users, setUsers] = useState<user[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [currentUser, setCurrentUser] = useState<user | null>(null);
  const [cities, setCities] = useState<string[]>([]);
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await fetch('https://data.gov.il/api/3/action/datastore_search?resource_id=e9701dcb-9f1c-43bb-bd44-eb380ade542f&limit=100000');
        const data = await response.json();
        const cityNames = Array.from(new Set(data.result.records.map((record: any) => record.name_in_english)));
        setCities(cityNames);
      } catch (error) {
        console.error('Error fetching cities:', error);
      }
    };
    fetchCities();
  }, []);

  const foodTypes = [
    "Afghan", "Albanian", "American", "Armenian", "Asian", "Austrian", "Azerbaijani",
    "Bangladeshi", "Belgian", "Belarusian", "Bolivian", "Bosnian", "Brazilian", "Bulgarian",
    "Caribbean", "Chilean", "Chinese", "Colombian", "Croatian", "Czech", "Danish",
    "Dominican", "Dutch", "Egyptian", "Emirati", "Eritrean", "Estonian", "Ethiopian",
    "Filipino", "Finnish", "French", "Georgian", "German", "Greek", "Haitian", "Hungarian",
    "Icelandic", "Indian", "Indonesian", "Iranian", "Iraqi", "Irish", "Israeli", "Italian",
    "Japanese", "Jordanian", "Kazakh", "Korean", "Latvian", "Lebanese", "Lithuanian",
    "Malaysian", "Mexican", "Moldovan", "Mongolian", "Moroccan", "Nepalese", "Norwegian",
    "Omani", "Pakistani", "Paraguayan", "Peruvian", "Polish", "Portuguese",
    "Puerto Rican", "Qatari", "Romanian", "Russian", "Saudi Arabian", "Scottish", "Serbian",
    "Slovak", "Spanish", "Sri Lankan", "Sudanese", "Swedish", "Swiss", "Syrian", "Thai",
    "Tibetan", "Tunisian", "Turkish", "Ukrainian", "Uruguayan", "Uzbek", "Venezuelan",
    "Vietnamese", "Welsh", "Yemeni"
  ];

  async function registerUser(newUser: user) {
    let validationErrors = {
      user_id: '', user_email: '', user_firstName: '', user_lastName: '',
      user_password: '', user_birthdate: '', user_image: '', user_phoneNumber: '',
      user_allergies: '', user_kosher: '', user_address: ''
    };
  
    // Refined validation functions with added logging for debugging
    const isValidId = (user_Id: number) => {
      const valid = user_Id > 0 && user_Id <= 999999999;
      if (!valid) console.log(`Invalid ID: ${user_Id}`);
      return valid;
    };
  
    const isValidEmail = (user_email: string) => {
      const email = user_email.trim(); // Trim email to remove any extra spaces
      const valid = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(email);
      if (!valid) console.log(`Invalid Email: ${email}`);
      return valid;
    };
  
    const isValidFirstname = (user_firstName: string) => {
      const valid = user_firstName.length > 0 && user_firstName.length <= 20;
      if (!valid) console.log(`Invalid First Name: ${user_firstName}`);
      return valid;
    };
  
    const isValidLastname = (user_lastName: string) => {
      const valid = typeof user_lastName === 'string' && user_lastName.length > 0 && user_lastName.length <= 20;
      if (!valid) console.log(`Invalid Last Name: ${user_lastName}`);
      return valid;
    };
  
    const isValidPassword = (user_password: string) => {
      const valid = user_password.length > 0 && user_password.length <= 12;
      if (!valid) console.log(`Invalid Password: ${user_password}`);
      return valid;
    };
  
    const isValidBirthdate = (user_birthdate: any) => {
      const date = new Date(user_birthdate);
      const valid = date instanceof Date && !isNaN(date.getTime());
      if (!valid) console.log(`Invalid Birthdate: ${user_birthdate}`);
      return valid;
    };
  
    const isValidImage = (user_image: string) => {
      const valid = user_image.length > 0;
      if (!valid) console.log(`Invalid Image: ${user_image}`);
      return valid;
    };
  
    const isValidPhoneNumber = (user_phoneNumber: string) => {
      const valid = /^\d{7,10}$/.test(user_phoneNumber.trim()); // Only allows 7-10 digits, trims spaces
      if (!valid) console.log(`Invalid Phone Number: ${user_phoneNumber}`);
      return valid;
    };
  
    const isValidAllergies = (user_allergies: string) => {
      const valid = user_allergies.length > 0;
      if (!valid) console.log(`Invalid Allergies: ${user_allergies}`);
      return valid;
    };
  
    const isValidKosher = (user_kosher: string) => {
      const valid = typeof user_kosher === 'string';
      if (!valid) console.log(`Invalid Kosher field: ${user_kosher}`);
      return valid;
    };
  
    const isValidAddress = (user_address: Address) => {
      const valid = user_address && typeof user_address === 'object' &&
        user_address.city.length > 0 &&
        user_address.street_Name.length > 0 &&
        typeof user_address.street_Num === 'number' &&
        typeof user_address.appartment_Num === 'number' &&
        typeof user_address.appartment_Floor === 'number';
      
      if (!valid) console.log(`Invalid Address: ${JSON.stringify(user_address)}`);
      return valid;
    };
  
    // Perform validation checks
    if (!isValidId(newUser.user_Id)) validationErrors.user_id = 'Invalid ID';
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
        Object.entries(validationErrors).filter(([_, error]) => error)
          .map(([field, error]) => `${field}: ${error}`).join('\n')
      );
      return null;
    }
  
    // Proceed with registration if no validation errors
    try {
      const existingUsers = await GetUsers('Users/getAll');
      const usersArray = Array.isArray(existingUsers.users) ? existingUsers.users : [];
      const userExists = usersArray.some((user: any) => user.user_id === newUser.user_Id || user.user_email === newUser.user_email);
  
      if (userExists) {
        alert('User with this Email or ID is already registered.');
        return null;
      }
  
      const response = await CreateUser('Users/Register', newUser);
      if (response) {
        setUsers((prevUsers: any[]) => [...prevUsers, { ...newUser, _id: response._id }]);
        return response;
      } else {
        console.error('Error during user registration');
        alert('Registration failed due to server error.');
        return null;
      }
    } catch (error) {
      console.error('Error registering user:', error);
      alert('An error occurred during registration. Please try again later.');
      return null;
    }
  }
  

  const getUser = async (_id?: string) => {
    try {
      if (_id) {
        const user = await GetUser(`Users/${_id}`, _id);
        return user;
      } else {
        const allUsers = await GetUsers('Users/getAll');
        return allUsers.users;
      }
    } catch (error) {
      console.error('Error fetching user(s):', error);
      return null;
    }
  };

  const getAllUsers = async () => {
    try {
      const allUsers = await GetUsers('Users/getAll');
      return allUsers.users;
    } catch (error) {
      console.error('Error fetching user(s):', error);
      return null;
    }
  };

  const updateUser = async (_id: string, updatedUser: user) => {
    console.log(_id, updatedUser);

    const isValidId = (user_id: number) => {
      const valid = user_id > 0 && user_id <= 999999999;
      if (!valid) console.log(`Invalid ID: ${user_id}`);
      return valid;
    };
    
    const isValidEmail = (user_email: string) => {
      const valid = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(user_email.trim());
      if (!valid) console.log(`Invalid Email: ${user_email}`);
      return valid;
    };
    
    const isValidFirstname = (user_firstName: string) => {
      const valid = user_firstName.length > 0 && user_firstName.length <= 20;
      if (!valid) console.log(`Invalid First Name: ${user_firstName}`);
      return valid;
    };
    
    const isValidLastname = (user_lastName: string) => {
      const valid = typeof user_lastName === 'string' && user_lastName.length > 0 && user_lastName.length <= 20;
      if (!valid) console.log(`Invalid Last Name: ${user_lastName}`);
      return valid;
    };
    
    const isValidPassword = (user_password: string) => {
      const valid = user_password.length > 0 && user_password.length <= 12;
      if (!valid) console.log(`Invalid Password: ${user_password}`);
      return valid;
    };
    
    const isValidBirthdate = (user_birthdate: any) => {
      const date = new Date(user_birthdate);
      const valid = date instanceof Date && !isNaN(date.getTime());
      if (!valid) console.log(`Invalid Birthdate: ${user_birthdate}`);
      return valid;
    };
    
    const isValidImage = (user_image: string) => {
      const valid = user_image.length > 0;
      if (!valid) console.log(`Invalid Image: ${user_image}`);
      return valid;
    };
    
    const isValidPhoneNumber = (user_phoneNumber: string) => {
      const valid = /^\d{7,10}$/.test(user_phoneNumber); // Allows only digits, 7-10 in length
      if (!valid) console.log(`Invalid Phone Number: ${user_phoneNumber}`);
      return valid;
    };
    
    const isValidAllergies = (user_allergies: string) => {
      const valid = user_allergies.length > 0;
      if (!valid) console.log(`Invalid Allergies: ${user_allergies}`);
      return valid;
    };
    
    const isValidKosher = (user_kosher: string) => {
      const valid = typeof user_kosher === 'string';
      if (!valid) console.log(`Invalid Kosher field: ${user_kosher}`);
      return valid;
    };
    
    const isValidAddress = (user_address: Address) => {
      const valid = typeof user_address === 'object' &&
        user_address.city.length > 0 &&
        user_address.street_Name.length > 0 &&
        typeof user_address.street_Num === 'number' &&
        typeof user_address.appartment_Num === 'number' &&
        typeof user_address.appartment_Floor === 'number';
      
      if (!valid) console.log(`Invalid Address: ${JSON.stringify(user_address)}`);
      return valid;
    };
    
    // Applying validations
    const validationErrors: { [key: string]: string } = {};
    
    if (!isValidId(updatedUser.user_Id)) validationErrors.user_Id = 'Invalid ID';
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
    
    const hasErrors = Object.values(validationErrors).some(error => error !== '');
    
    if (hasErrors) {
      console.log('Validation failed:', validationErrors);
      alert(
        'Validation errors:\n' +
        Object.entries(validationErrors).filter(([_, error]) => error)
          .map(([field, error]) => `${field}: ${error}`).join('\n')
      );
      return null;
    }

    try {
      const response = await UpdateUser(_id ,updatedUser);
      setUsers((prevUsers) => prevUsers.map(user => (user._id === _id ? response : user)));
      return response;
    } catch (error) {
      console.error('Error updating user:', error);
      return null;
    }
  };

  const handleDeleteUser = async (_id: string) => {
    try {
      const response = await DeleteUserPhysically('users/Physic/delete/'+_id);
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

  async function createEvent(newEvent: Event) {
    let validationErrors = {
      event_hostFName: '', event_hostLName: '', event_date: '', event_time: '',
      event_foodType: '', event_price: '', event_location: ''
    };

    const isValidHostName = (name: string) => name.length > 0 && name.length <= 20;
    const isValidDate = (event_date: Date) => event_date instanceof Date && !isNaN(event_date.getTime());
    const isValidTime = (event_time: string) => event_time.length > 0;
    const isValidFoodType = (foodType: string) => foodType.length > 0;
    const isValidPrice = (event_price: string | number) => typeof event_price === 'number' && event_price >= 0;
    const isValidLocation = (event_location: Address) =>
      event_location.city.length > 0 && event_location.street_Name.length > 0 &&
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
        Object.entries(validationErrors).filter(([_, error]) => error)
          .map(([field, error]) => `${field}: ${error}`).join('\n')
      );
      return { success: false, error: 'Validation failed' };
    }

    const completeEvent = { ...newEvent };

    try {
      const response = await CreateEvent('events', completeEvent);
      setEvents(prevEvents => [...prevEvents, { ...completeEvent, _id: response._id }]);
      return response;
    } catch (error) {
      console.error('Error creating event:', error);
      return null;
    }
  }

  const getEvent = async (_id?: string) => {
    try {
      if (_id) {
        const event = await GetEvents(`Events/${_id}`);
        return event;
      } else {
        const allEvents = await GetEvents('Events/GetAllEvents');
        return allEvents;
      }
    } catch (error) {
      console.error('Error fetching event(s):', error);
      return null;
    }
  };

  const getAllEvents = async () => {
    try {
      const allEvents = await GetEvents('Events/GetAllEvents');
      return allEvents || [];
    } catch (error) {
      console.error('Error fetching event(s):', error);
      return null;
    }
  };

  const updateEvent = async (_id: string, updatedEvent: Event) => {
    let validationErrors = {
      event_hostFName: '', event_hostLName: '', event_date: '', event_time: '',
      event_foodType: '', event_price: '', event_location: ''
    };

    const isValidHostName = (name: string) => name.length > 0 && name.length <= 20;
    const isValidDate = (event_date: Date) => event_date instanceof Date && !isNaN(event_date.getTime());
    const isValidTime = (event_time: string) => event_time.length > 0;
    const isValidFoodType = (foodType: string) => foodType.length > 0;
    const isValidPrice = (event_price: number) => typeof event_price === 'number' && event_price >= 0;
    const isValidLocation = (event_location: Address) =>
      event_location.city.length > 0 && event_location.street_Name.length > 0 &&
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
        Object.entries(validationErrors).filter(([_, error]) => error)
          .map(([field, error]) => `${field}: ${error}`).join('\n')
      );
      return { success: false, error: 'Validation failed' };
    }

    const completeEvent = { ...updatedEvent };

    try {
      const response = await UpdateEvent(`Events/:}`+_id ,completeEvent);
      setEvents(prevEvents => prevEvents.map(event => (event._id === _id ? response : event)));
      return response;
    } catch (error) {
      console.error('Error updating event:', error);
      return null;
    }
  };

  const handleDeleteEvent = async (_id: string) => {
    try {
      const response = await DeleteEventPhysically(_id);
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

  async function SearchFilteredEvents(filters: any) {
    try {
      const res = await SearchEvents('/Events/SearchEvent', filters);
      return res;
    } catch (error) {
      console.error('Error searching events:', error);
      return [];
    }
  }

  async function fetchEvents() {
    try {
      const res = await GetEvents('Events/GetAllEvents');
      return res || [];
    } catch (error) {
      console.error('Failed to fetch events:', error);
      return [];
    }
  }

  async function registeredEvents() {
    let userId = currentUser?._id;
    if (userId) {
      try {
        const res = await GetUsersEvents('/Events/RegisteredEvents', userId);
        setEvents(res);
      } catch (error) {
        console.error('Error fetching registered events:', error);
      }
    }
  }

  async function login(email: string, password: string): Promise<boolean> {
    try {
      const response = await LoginUser('Users/Login', email, password);
      if (response && response.user) {
        if (email === 'Admin1@gmail.com' && password === 'Admin1') {
          setCurrentUser({ ...response.user, isAdmin: true }); 
         router.navigate('/AdminTable');
        } else {
          setCurrentUser(response.user);
        }
        return true;
      } else {
        throw new Error('Invalid login response');
      }
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  }
  

  function logout() {
    setCurrentUser(null);  
    localStorage.removeItem('currentUser');  
    console.log('User logged out');
  }

  

  

  return (
    <MainContext.Provider value={{
      currentUser, users, events, foodTypes, registerUser, cities ,updateUser, getAllUsers,getUser, createEvent, getAllEvents,getEvent,
      updateEvent, handleDeleteEvent, handleLogicalDeleteEvent, handleLogicalDeleteUser,
      handleDeleteUser, login, logout, registeredEvents, SearchFilteredEvents, fetchEvents,
    }}>
      {children}
    </MainContext.Provider>
  );
}

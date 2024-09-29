import React, { useEffect, useState, useContext } from 'react';
import { MainContext } from '../context/mainContext';
import { user } from '../types/User';
import { Event } from '../types/Event';
import { UpdateEvent, UpdateUser } from '../api';
import '../styles/AdminTable.css';
import Footer from '../components/footer';

export default function AdminTable(): JSX.Element {
  const { getAllUsers, getAllEvents, handleDeleteUser, handleDeleteEvent, foodTypes, cities } = useContext<any>(MainContext);
  const [users, setUsers] = useState<user[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [editingUsers, setEditingUsers] = useState<{ [key: string]: user }>({});
  const [editingEvents, setEditingEvents] = useState<{ [key: string]: Event }>({});

  useEffect(() => {
    async function fetchData() {
      const usersData = await getAllUsers();
      const eventsData = await getAllEvents();
      setUsers(usersData);
      setEvents(eventsData);
    }
    fetchData();
  }, [getAllUsers, getAllEvents]);

  const handleUserChange = (objectId: string, fieldToUpdate: keyof user, newValue: any) => {
    setEditingUsers((prev) => ({
      ...prev,
      [objectId]: { ...prev[objectId], [fieldToUpdate]: newValue },
    }));
  };

  const saveUserChanges = async (objectId: string) => {
    const updatedUser = editingUsers[objectId];
    if (updatedUser) {
      try {
        await UpdateUser(`${objectId}`, objectId, updatedUser);
        setUsers((prevUsers) =>
          prevUsers.map((user) => (user._id === objectId ? updatedUser : user))
        );
        console.log('User updated successfully');
        setEditingUsers((prev) => {
          const updated = { ...prev };
          delete updated[objectId];
          return updated;
        });
      } catch (error) {
        console.error('Error updating user:', error);
      }
    }
  };

  const handleEventChange = (objectId: string, fieldToUpdate: keyof Event, newValue: any) => {
    setEditingEvents((prev) => ({
      ...prev,
      [objectId]: { ...prev[objectId], [fieldToUpdate]: newValue },
    }));
  };

  const saveEventChanges = async (objectId: string) => {
    const updatedEvent = editingEvents[objectId];
    if (updatedEvent) {
      try {
        await UpdateEvent(`events/${objectId}`, objectId, updatedEvent);
        setEvents((prevEvents) =>
          prevEvents.map((event) => (event._id === objectId ? updatedEvent : event))
        );
        console.log('Event updated successfully');
        setEditingEvents((prev) => {
          const updated = { ...prev };
          delete updated[objectId];
          return updated;
        });
      } catch (error) {
        console.error('Error updating event:', error);
      }
    }
  };

  const formatDate = (date: any) => {
    if (!date) return ""; 
    const validDate = new Date(date);
    return !isNaN(validDate.getTime()) ? validDate.toISOString().substring(0, 10) : ""; 
  };

  return (
    <div>
      <div className="admin-container">
        <h1>Admin Panel</h1>
        <div className="circle-container">
          <div className="circle">
            <span>Amount of Users</span>
            <p>{users.length}</p>
          </div>
          <div className="circle">
            <span>Amount of Events</span>
            <p>{events.length}</p>
          </div>
        </div>

        <div className="tables-container">
          <h2>Users</h2>
          <table cellPadding="10" style={{ width: '100%', marginBottom: '20px' }}>
            <thead>
              <tr>
                <th>Object</th>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>City</th>
                <th>Street Name</th>
                <th>Street Number</th>
                <th>Appartment Floor</th>
                <th>Appartment Number</th>
                <th>Birthdate</th>
                <th>Image</th>
                <th>Allergies</th>
                <th>Kosher</th>
                <th>About Self</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.user_id}</td> {/* מציג את תעודת הזהות */}
                  <td>
                    <input
                      type="text"
                      value={editingUsers[user._id]?.user_firstName || user.user_firstName}
                      onChange={(e) => handleUserChange(user._id!, 'user_firstName', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editingUsers[user._id]?.user_lastName || user.user_lastName}
                      onChange={(e) => handleUserChange(user._id!, 'user_lastName', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="email"
                      value={editingUsers[user._id]?.user_email || user.user_email}
                      onChange={(e) => handleUserChange(user._id!, 'user_email', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editingUsers[user._id]?.user_phoneNumber || user.user_phoneNumber}
                      onChange={(e) => handleUserChange(user._id!, 'user_phoneNumber', e.target.value)}
                    />
                  </td>
                  <td>
                    <select
                      value={editingUsers[user._id]?.user_address?.city || user.user_address?.city || ''}
                      onChange={(e) =>
                        handleUserChange(user._id!, 'user_address', {
                          ...user.user_address,
                          city: e.target.value,
                        })
                      }
                    >
                      <option value="">Select City</option>
                      {cities.map((city: string, index: number) => (
                        <option key={index} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editingUsers[user._id]?.user_address?.street_Name || user.user_address?.street_Name || ''}
                      onChange={(e) =>
                        handleUserChange(user._id!, 'user_address', {
                          ...user.user_address,
                          street_Name: e.target.value,
                        })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editingUsers[user._id]?.user_address?.street_Num || user.user_address?.street_Num || ''}
                      onChange={(e) =>
                        handleUserChange(user._id!, 'user_address', {
                          ...user.user_address,
                          street_Num: Number(e.target.value),
                        })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editingUsers[user._id]?.user_address?.appartment_Floor || user.user_address?.appartment_Floor || ''}
                      onChange={(e) =>
                        handleUserChange(user._id!, 'user_address', {
                          ...user.user_address,
                          appartment_Floor: Number(e.target.value),
                        })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editingUsers[user._id]?.user_address?.appartment_Num || user.user_address?.appartment_Num || ''}
                      onChange={(e) =>
                        handleUserChange(user._id!, 'user_address', {
                          ...user.user_address,
                          appartment_Num: Number(e.target.value),
                        })
                      }
                    />
                  </td>
                  <td>{new Date(user.user_birthdate).toLocaleDateString()}</td>
                  <td>
                    <img src={user.user_image} alt="User" style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editingUsers[user._id]?.user_allergies || user.user_allergies}
                      onChange={(e) => handleUserChange(user._id!, 'user_allergies', e.target.value)}
                    />
                  </td>
                  <td>
                    <select
                      name="user_kosher"
                      value={editingUsers[user._id]?.user_kosher || user.user_kosher}
                      onChange={(e) => handleUserChange(user._id!, 'user_kosher', e.target.value)}
                    >
                      <option value="">Select Kosher Status</option>
                      <option value="kosher">Kosher</option>
                      <option value="non-kosher">Non-Kosher</option>
                    </select>
                  </td>
                  <td>
                    <textarea
                      value={editingUsers[user._id]?.user_about || user.user_about || ''}
                      onChange={(e) => handleUserChange(user._id!, 'user_about', e.target.value)}
                    />
                  </td>
                  <td>
                    <button onClick={() => saveUserChanges(user._id!)}>Save</button>
                    <button onClick={() => handleDeleteUser(user._id!)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* טבלת אירועים */}
          <h2>Events</h2>
          <table cellPadding="10" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Event ID</th>
                <th>Host First Name</th>
                <th>Host Last Name</th>
                <th>Date</th>
                <th>City</th>
                <th>Street Name</th>
                <th>Street Number</th>
                <th>Appartment Floor</th>
                <th>Appartment Number</th>
                <th>Kosher Status</th>
                <th>Food Type</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event._id}>
                  <td>{event._id}</td>
                  <td>
                    <input
                      type="text"
                      value={editingEvents[event._id]?.event_hostFName || event.event_hostFName}
                      onChange={(e) => handleEventChange(event._id!, 'event_hostFName', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editingEvents[event._id]?.event_hostLName || event.event_hostLName}
                      onChange={(e) => handleEventChange(event._id!, 'event_hostLName', e.target.value)}
                    />
                  </td>
                  <input
  type="date"
  value={formatDate(editingEvents[event._id]?.event_date || event.event_date)}
  onChange={(e) => handleEventChange(event._id!, 'event_date', new Date(e.target.value))}
/>
                  <td>
                    <select
                      value={editingEvents[event._id]?.event_location?.city || event.event_location?.city || ''}
                      onChange={(e) =>
                        handleEventChange(event._id!, 'event_location', {
                          ...event.event_location,
                          city: e.target.value,
                        })
                      }
                    >
                      <option value="">Select City</option>
                      {cities.map((city: string, index: number) => (
                        <option key={index} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editingEvents[event._id]?.event_location?.street_Name || event.event_location?.street_Name || ''}
                      onChange={(e) =>
                        handleEventChange(event._id!, 'event_location', {
                          ...event.event_location,
                          street_Name: e.target.value,
                        })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editingEvents[event._id]?.event_location?.street_Num || event.event_location?.street_Num || ''}
                      onChange={(e) =>
                        handleEventChange(event._id!, 'event_location', {
                          ...event.event_location,
                          street_Num: Number(e.target.value),
                        })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editingEvents[event._id]?.event_location?.appartment_Floor || event.event_location?.appartment_Floor || ''}
                      onChange={(e) =>
                        handleEventChange(event._id!, 'event_location', {
                          ...event.event_location,
                          appartment_Floor: Number(e.target.value),
                        })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editingEvents[event._id]?.event_location?.appartment_Num || event.event_location?.appartment_Num || ''}
                      onChange={(e) =>
                        handleEventChange(event._id!, 'event_location', {
                          ...event.event_location,
                          appartment_Num: Number(e.target.value),
                        })
                      }
                    />
                  </td>
                  <td>
                    <select
                      name="event_kosher"
                      value={editingEvents[event._id]?.kosher || event.event_kosher}
                      onChange={(e) => handleEventChange(event._id!, 'event_kosher', e.target.value)}
                    >
                      <option value="kosher">Kosher</option>
                      <option value="non-kosher">Non-Kosher</option>
                    </select>
                  </td>
                  <td>
                    <select
                      value={editingEvents[event._id]?.event_foodType || event.event_foodType}
                      onChange={(e) => handleEventChange(event._id!, 'event_foodType', e.target.value)}
                    >
                      <option value="">Select Food Type</option>
                      {foodTypes.map((foodType: any, index: any) => (
                        <option key={index} value={foodType}>
                          {foodType}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editingEvents[event._id]?.event_price || event.event_price}
                      onChange={(e) => handleEventChange(event._id!, 'event_price', e.target.value)}
                    />
                  </td>
                  <td>
                    <button onClick={() => saveEventChanges(event._id!)}>Save</button>
                    <button onClick={() => handleDeleteEvent(event._id!)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer/>
    </div>
  );
}

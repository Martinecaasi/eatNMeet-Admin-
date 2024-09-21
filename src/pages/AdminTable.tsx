import React, { useContext, useEffect, useState } from 'react';
import { MainContext } from '../context /mainContext';
import '../styles/adminTable.css';

export default function AdminTable() {
  const { foodTypes,getUser, getEvent, handleDeleteUser, handleDeleteEvent, handleUpdateUser, handleUpdateEvent } = useContext<any>(MainContext);
  const [users, setUsers] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const userData = await getUser();
        setUsers(userData || []);

        const eventData = await getEvent();
        setEvents(eventData || []);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError('Could not fetch data. Please try again later.');
      }
    }
    fetchData();
  }, [getUser, getEvent]);

  const handleSaveUser = async (user: any) => {
    try {
      await handleUpdateUser(user);
      setEditingUserId(null); 
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const handleSaveEvent = async (event: any) => {
    try {
      await handleUpdateEvent(event);
      setEditingEventId(null); 
    } catch (error) {
      console.error("Error updating event:", error);
    }
  };

  const handleDeleteUserById = async (_id: string) => {
    try {
      await handleDeleteUser(_id);
      setUsers(users.filter(user => user._id !== _id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const handleDeleteEventById = async (_id: string) => {
    try {
      await handleDeleteEvent(_id);
      setEvents(events.filter(event => event._id !== _id));
    } catch (error) {
      console.error("Error deleting event:", error);
    }
  };

  return (
    <>
      <div className="admin-container">
        {error && <div className="error-message">{error}</div>}
        <h2>Admin Dashboard</h2>
        <div className="stats-section">
          <div className="stat-circle large-circle">
            Total Users<br />{users.length}
          </div>
          <div className="stat-circle large-circle">
            Total Events<br />{events.length}
          </div>
        </div>


        <div className="table-section">
          <h2>Users</h2>
          <table>
            <thead>
            <tr>
                <th>_id</th>
                <th>Id</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Address</th>
                <th>Email</th>
                <th>Password</th>
                <th>Birthdate</th>
                <th>Image</th>
                <th>Phone Number</th>
                <th>Allergies</th>
                <th>Kosher Status</th>
                <th>About Me</th>
                <th>Edit Info</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id}>
                    <td>{user._id}</td>
                    <td>
                      {editingUserId === user._id ? (
                        <input
                          type="text"
                          value={user.user_firstName}
                          onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_firstName: e.target.value } : u))}
                        />
                      ) : (
                        user.user_firstName
                      )}
                    </td>
                    <td>
                      {editingUserId === user._id ? (
                        <input
                          type="text"
                          value={user.user_lastName}
                          onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_lastName: e.target.value } : u))}
                        />
                      ) : (
                        user.user_lastName
                      )}
                    </td>
                    <td>
                {editingUserId === user._id ? (
                  <div>
                    <input
                      type="text"
                      placeholder="City"
                      value={user.user_address.city}
                      onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_address: { ...u.user_address, city: e.target.value } } : u))}
                    />
                    <input
                      type="text"
                      placeholder="Street Name"
                      value={user.user_address.street_Name}
                      onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_address: { ...u.user_address, street_Name: e.target.value } } : u))}
                    />
                    <input
                      type="text"
                      placeholder="Street Number"
                      value={user.user_address.street_Num}
                      onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_address: { ...u.user_address, street_Num: e.target.value } } : u))}
                    />
                    <input
                      type="text"
                      placeholder="Apartment Number"
                      value={user.user_address.appartment_Num}
                      onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_address: { ...u.user_address, appartment_Num: e.target.value } } : u))}
                    />
                    <input
                      type="text"
                      placeholder="Floor"
                      value={user.user_address.appartment_Floor}
                      onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_address: { ...u.user_address, appartment_Floor: e.target.value } } : u))}
                    />
                  </div>
                ) : (
                  `${user.user_address.city}, ${user.user_address.street_Name} ${user.user_address.street_Num}, Apt ${user.user_address.appartment_Num}, Floor ${user.user_address.appartment_Floor}`
                )}
              </td>
                    
                    <td>
                      {editingUserId === user._id ? (
                        <input
                          type="email"
                          value={user.user_email}
                          onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_email: e.target.value } : u))}
                        />
                      ) : (
                        user.user_email
                      )}
                    </td>
                    <td>
                      {editingUserId === user._id ? (
                        <input
                          type="date"
                          value={user.user_birthdate}
                          onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_birthdate: e.target.value } : u))}
                        />
                      ) : (
                        user.user_birthdate
                      )}
                    </td>
                    <td>
                      {editingUserId === user._id ? (
                        <input
                          type='image'
                          value={user.user_image}
                          onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_image: e.target.value } : u))}
                        />
                      ) : (
                        user.user_image
                      )}
                    </td>
                    <td>
                      {editingUserId === user._id ? (
                        <input
                          type='number'
                          value={user.user_phoneNumber}
                          onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_phoneNumber: e.target.value } : u))}
                        />
                      ) : (
                        user.user_phoneNumber
                      )}
                    </td>

                    <td>
                      {editingUserId === user._id ? (
                        <input
                          type='string'
                          value={user.user_allergies}
                          onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_allergies: e.target.value } : u))}
                        />
                      ) : (
                        user.user_allergies
                      )}
                    </td>
                    <td>
  {editingUserId === user._id ? (
    <select
      value={user.user_kosher}
      onChange={(e) =>
        setUsers(users.map(u =>
          u._id === user._id ? { ...u, user_kosher: e.target.value } : u
        ))
      }
    >
      <option value="">Select Kosher Status</option>
      <option value="kosher">Kosher</option>
      <option value="non-kosher">Non-Kosher</option>
    </select>
  ) : (
    user.user_kosher
  )}
</td>
<td>
                      {editingUserId === user._id ? (
                        <input
                          type='string'
                          value={user.user_about}
                          onChange={(e) => setUsers(users.map(u => u._id === user._id ? { ...u, user_about: e.target.value } : u))}
                        />
                      ) : (
                        user.user_about
                      )}
                    </td>


                    <td>
                      {editingUserId === user._id ? (
                        <>
                          <button onClick={() => handleSaveUser(user)}>Save</button>
                          <button onClick={() => setEditingUserId(null)}>Cancel</button>
                        </>
                      ) : (
                        <button onClick={() => setEditingUserId(user._id)}>Edit</button>
                      )}
                    </td>
                    <td>
                      <button onClick={() => handleDeleteUserById(user._id)}>Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center">No users found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-section">
          <h2>Events</h2>
          <table>
            <thead>
              <tr>
                <th>_id</th>
                <th>Host First Name</th>
                <th>Host Last Name</th>
                <th>Date Of Event</th>
                <th>Time Of Event</th>
                <th>Event Kosher Status</th>
                <th>Event Foodtype</th>
                <th>Location Of Event</th>
                <th>Price Of Event</th>
                <th>Allergies Warning</th>
                <th>Participants</th>
                <th>Max Participants</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {events.length > 0 ? (
                events.map((event) => (
                  <tr key={event._id}>
                    <td>{event._id}</td>
                    <td>
                      {editingEventId === event._id ? (
                        <input
                          type="text"
                          value={event.event_hostFName}
                          onChange={(e) => setEvents(events.map(ev => ev._id === event._id ? { ...ev, event_hostFName: e.target.value } : ev))}
                        />
                      ) : (
                        event.event_hostFName
                      )}
                    </td>
                    <td>
                      {editingEventId === event._id ? (
                        <input
                          type="text"
                          value={event.event_hostLName}
                          onChange={(e) => setEvents(events.map(ev => ev._id === event._id ? { ...ev, event_hostLName: e.target.value } : ev))}
                        />
                      ) : (
                        event.event_hostLName
                      )}
                    </td>
                    <td>
                      {editingEventId === event._id ? (
                        <input
                          type="date"
                          value={event.event_date.toISOString().substring(0, 10)}
                          onChange={(e) => setEvents(events.map(ev => ev._id === event._id ? { ...ev, event_date: e.target.value } : ev))}
                        />
                      ) : (
                        event.event_date
                      )}
                    </td>
                    <td>
                      {editingEventId === event._id ? (
                        <input
                          type="time"
                          value={event.event_time}
                          onChange={(e) => setEvents(events.map(ev => ev._id === event._id ? { ...ev, event_time: e.target.value } : ev))}
                        />
                      ) : (
                        event.event_time
                      )}
                    </td>
                    <td>
  {editingEventId === event._id ? (
    <select
      value={event.event_kosher}
      onChange={(e) =>
        setEvents(events.map(u =>
          u._id === event._id ? { ...u, event_kosher: e.target.value } : u
        ))
      }
    >
      <option value="">Select Kosher Status</option>
      <option value="kosher">Kosher</option>
      <option value="non-kosher">Non-Kosher</option>
    </select>
  ) : (
    event.event_kosher
  )}
</td>
<td>
      {editingEventId === event._id ? (
        <select
          value={event.event_foodType}
          onChange={(e) =>
            setEvents(events.map(ev =>
              ev._id === event._id
                ? { ...ev, event_foodType: e.target.value }
                : ev
            ))
          }
        >
          <option value="">Select Cuisine Type</option>
          {foodTypes.map((type: any) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      ) : (
        event.event_foodType
      )}
    </td>
    


   
    
          <td>
                      {editingEventId === event._id ? (
                        <input
                          type="number"
                          value={event.event_price}
                          onChange={(e) => setEvents(events.map(ev => ev._id === event._id ? { ...ev, event_price: e.target.value } : ev))}
                        />
                      ) : (
                        event.event_price
                      )}
                    </td>
                    <td>
                      {editingEventId === event._id ? (
                        <input
                          type="text"
                          value={event.event_allergies}
                          onChange={(e) => setEvents(events.map(ev => ev._id === event._id ? { ...ev, event_allergies: e.target.value } : ev))}
                        />
                      ) : (
                        event.event_allergies
                      )}
                    </td>
                    <td>
                      {editingEventId === event._id ? (
                        <input
                          type="number"
                          value={event.event_Participants}
                          onChange={(e) => setEvents(events.map(ev => ev._id === event._id ? { ...ev, event_participants: e.target.value } : ev))}
                        />
                      ) : (
                        event.event_Participants
                      )}
                    </td>
                    <td>
                      {editingEventId === event._id ? (
                        <input
                          type="number"
                          value={event.event_maxParticipants}
                          onChange={(e) => setEvents(events.map(ev => ev._id === event._id ? { ...ev, event_maxparticipants: e.target.value } : ev))}
                        />
                      ) : (
                        event.event_maxParticipants
                      )}
                    </td>

                    <td>
                      {editingEventId === event._id ? (
                        <>
                          <button onClick={() => handleSaveEvent(event)}>Save</button>
                          <button onClick={() => setEditingEventId(null)}>Cancel</button>
                        </>
                      ) : (
                        <button onClick={() => setEditingEventId(event._id)}>Edit</button>
                      )}
                    </td>
                    <td>
                      <button onClick={() => handleDeleteEventById(event._id)}>Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center">No events found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

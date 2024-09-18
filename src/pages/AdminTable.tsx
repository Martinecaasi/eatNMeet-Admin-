import React, { useContext, useEffect, useState } from 'react';
import { MainContext } from '../context /mainContext';

export default function AdminTable() {
  const { getUser, getEvent, handleDeleteUser, handleDeleteEvent, registerUser, createEvent } = useContext<any>(MainContext);
  const [users, setUsers] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      const userData = await getUser();
      setUsers(userData);
      const eventData = await getEvent();
      setEvents(eventData);
    }
    fetchData();
  }, []);

  const handleDeleteUserById = async (_id: string) => {
    await handleDeleteUser(_id);
    setUsers(users.filter(user => user._id !== _id)); 
  };

  const handleDeleteEventById = async (_id: string) => {
    await handleDeleteEvent(_id);
    setEvents(events.filter(event => event._id !== _id)); 
  };

  return (
    <div className="admin-table">
      <h2>Users</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.user_id}</td>
              <td>{`${user.user_firstName} ${user.user_lastName}`}</td>
              <td>{user.user_email}</td>
              <td>
                <button onClick={() => window.location.href = `/edit-user/${user._id}`}>Edit</button>
                <button onClick={() => handleDeleteUserById(user._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Events</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Host</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event._id}>
              <td>{event.event_id}</td>
              <td>{`${event.event_hostFName} ${event.event_hostLName}`}</td>
              <td>{new Date(event.event_date).toLocaleDateString()}</td>
              <td>
                <button onClick={() => window.location.href = `/edit-event/${event._id}`}>Edit</button>
                <button onClick={() => handleDeleteEventById(event._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={() => window.location.href = '/Register'}>Add New User</button>
      <button onClick={() => window.location.href = '/createEvent'}>Add New Event</button>
    </div>
  );
}

import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainContext } from '../context/mainContext';
import { Event } from '../types/Event';
import '../styles/eventList.css';

export default function EventList() {
  const { fetchEvents, currentUser } = useContext<any>(MainContext);
  const [events, setEvents] = useState<Event[]>([]);
  const [randomEvents, setRandomEvents] = useState<Event[]>([]);
  const navigate = useNavigate();
  const itemsPerPage = 3;

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const fetchedEvents = await fetchEvents();
        setEvents(fetchedEvents);
        selectRandomEvents(fetchedEvents);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };

    loadEvents();
  }, [fetchEvents]);

  const selectRandomEvents = (events: Event[]) => {
    const shuffled = events.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, itemsPerPage); // Get three random events
    setRandomEvents(selected);
  };

  const handleEventClick = (eventId: string) => {
    if (currentUser) {
      navigate(`/events/${eventId}`);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="event-list-container">
      <h2 className="event-h2">Upcoming Events</h2>
      <div className="event-list">
        {randomEvents.map((event) => (
          <div
            key={event._id}
            className="event-card"
            onClick={() => handleEventClick(event._id)}
          >
            <p className="event-cuisine">{event.event_foodType} Cuisine</p>
            <p className="event-location">{event.event_location.street_Name}, {event.event_location.city}</p>
            <p className="event-details">For More Details...</p>
          </div>
        ))}
      </div>
    </div>
  );
}

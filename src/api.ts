import { user } from "./types/User";

const BASE_URL = 'https://eatnmeet.onrender.com/api';

export async function CreateUser(url: string, data: any) {
  try {
    const response = await fetch(`${BASE_URL}/${url}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const errorDetails = await response.json();
      throw new Error(`Error: ${errorDetails.message}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

export async function LoginUser(url: string, email: string, password: string) {
  const response = await fetch(`${BASE_URL}/${url}`, {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json',
      },
      body: JSON.stringify({ user_email: email, user_password: password })
  });
  if (!response.ok) {
      throw new Error(response.statusText);
  }

  return await response.json();
}

export async function GetUsersEvents(url: string, id: string) {
  try {
      const response = await fetch(`${BASE_URL}/${url}/${id}`, {
          method: 'GET',  
          headers: {
              'Content-Type': 'application/json',
          },
      });

      if (!response.ok) {
          throw new Error(`Failed to fetch events: ${response.statusText}`);
      }
      return await response.json();
  } catch (error) {
      console.error("Error fetching events for user", id);
      throw new Error("An error occurred while fetching events. Please try again later.");
  }  
}

export async function GetUsers(url: string) {
  try {
      const response = await fetch(`${BASE_URL}/${url}`, {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      });

      if (!response.ok) {
          throw new Error(`Failed to fetch users: ${response.statusText}`);
      }

      return await response.json();
  } catch (error) {
      console.error("Error fetching users:", error);
      throw new Error("An error occurred while fetching users. Please try again later.");
  }
}

export async function GetUser(url: string, id: string) {
  try {
      const response = await fetch(`${BASE_URL}/${url}/${id}`, {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      });

      if (!response.ok) {
          throw new Error(`Failed to fetch user: ${response.statusText}`);
      }

      return await response.json();
  } catch (error) {
      console.error("Error fetching user:", error);
      throw new Error("An error occurred while fetching the user. Please try again later.");
  }
}

export async function UpdateUser(id: string, _id: string, updatedUser: user): Promise<user> {
  const response = await fetch(`${BASE_URL}/Users/Edit/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedUser),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Error response:', errorText); 
    throw new Error(response.statusText);
  }

  return await response.json();
}

export async function LogicalDeleteUser(userId: string) {
  const response = await fetch(`${BASE_URL}/Users/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ isDeleted: true }),
  });

  if (!response.ok) throw new Error(response.statusText);
  return await response.json();
}

export async function DeleteUserPhysically(url: string) {
  const response = await fetch(`${BASE_URL}/${url}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error(response.statusText);
  return await response.json();
}


export async function CreateEvent(url: string, data: any) {
  const response = await fetch(`${BASE_URL}/${url}`, {
            method: 'POST',
            headers: {
                      'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
  });
  if(!response.ok) 
            throw new Error(response.statusText);
  return await response.json();
}export async function GetEvents(url: string) {
  try {
      const response = await fetch(`${BASE_URL}/${url}`, {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      });
      if (!response.ok) {
          throw new Error(`Failed to fetch events: ${response.statusText}`);
      }
      return await response.json();
  } catch (error) {
      console.error("Error fetching events:", error);
      throw new Error("An error occurred while fetching events. Please try again later.");
  }
}

export async function GetEvent(url: string, id: string) {
  try {
      const response = await fetch(`${BASE_URL}/${url}/${id}`, {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      });

      if (!response.ok) {
          throw new Error(`Failed to fetch event: ${response.statusText}`);
      }

      return await response.json();
  } catch (error) {
      console.error("Error fetching event:", error);
      throw new Error("An error occurred while fetching the event. Please try again later.");
  }
}


export async function UpdateEvent(id: string, _id: string, completeEvent: { maxParticipants: number; _id?: string; event_hostLName: string; event_hostFName: string; event_date: Date; event_time: string; event_kosher: boolean; event_foodType: string; event_location: { city: string; street_Name: string; street_Num: number; appartment_Floor: number; appartment_Num: number; }; event_price: number; event_warning: string; event_Participants?: user[]; }, updatedEvent: Event): Promise<Event> {
  const response = await fetch(`${BASE_URL}/Events/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedEvent),
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  return await response.json();
}

export async function LogicalDeleteEvent(_id: string) {
  const response = await fetch(`${BASE_URL}/Events/${_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ isDeleted: true }),
  });

  if (!response.ok) throw new Error(response.statusText);
  return await response.json();
}

export async function DeleteEventPhysically(_id: string) {
  const response = await fetch(`${BASE_URL}/events/${_id}`, { method: 'DELETE' });
  if (!response.ok) throw new Error(response.statusText);
  return await response.json();
}

export async function SearchEvents(url: string, filters: any) {
  try {
      const response = await fetch(`${BASE_URL}/${url}`, {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify(filters), 
      });
  
      if (!response.ok) {
          throw new Error(response.statusText); 
      }
  
      return await response.json(); 
  } catch (error) {
      console.error("Error fetching events:", error);
      throw error; 
  }
}

export async function GetEventsForNextWeek(url:string) {
  const response = await fetch(`${BASE_URL}/${url}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  return await response.json();
}

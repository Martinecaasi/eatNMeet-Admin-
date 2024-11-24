import { user } from "./types/User";
import { Event } from "./types/Event";


const BASE_URL = 'https://eatnmeet.onrender.com/api';

export async function CreateUser(url: string, data: any) {
  try {
    console.log(data);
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
  try {
    console.log('Logging in with:', { email, password }); 
    const endpoint = `${BASE_URL}/${url}`; 
    console.log('Endpoint:', endpoint); 

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ user_email: email, user_password: password }),
    });

    console.log('Response status:', response.status); 
    if (!response.ok) {
      const errorDetails = await response.json().catch(() => null);
      console.error('Login API response error:', response.status, errorDetails);
      throw new Error(response.statusText);
    }

    return await response.json();
  } catch (error) {
    console.error('Error in LoginUser function:', error);
    throw error;
  }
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

export async function UpdateUser(_id: string, updatedUser: user): Promise<user> {
  console.log(_id,updatedUser);

  const response = await fetch(`${BASE_URL}/Users/Edit/${_id}`, {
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


export async function UpdateEvent(_id: string, data: Event): Promise<Event> {
  console.log('_id', data)
  const response = await fetch(`${BASE_URL}/Events/EditEvent/${_id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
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

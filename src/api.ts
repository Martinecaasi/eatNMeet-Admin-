const BASE_URL = 'https://eatnmeet.onrender.com/api';

export async function CreateUser(url: string, data: any) {
  console.log(JSON.stringify(data));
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
}

export async function GetUsers(url: string):Promise<any> {
          const response = await fetch(`${BASE_URL}/${url}`);
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}

export async function UpdateUser(url: string, data: any) {
          const response = await fetch(`${BASE_URL}/${url}`, {
                    method: 'PUT',
                    headers: {
                              'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
          });
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}

export async function LogicalDeleteUser(userId: string) {
          const response = await fetch(`${BASE_URL}/users/${userId}`, {
            method: 'PUT', 
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ isDeleted: true }), 
          });
        
          if (!response.ok) throw new Error(response.statusText);
          return await response.json();
        }
export async function DeleteUserPhisically(url: string) {
          const response = await fetch(`${BASE_URL}/${url}`, {
                    method: 'DELETE',
          });
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}

export async function LoginUser(url: string, data: any) {
  const response = await fetch(`${BASE_URL}/${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error(response.statusText);
  }
  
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
}

export async function GetEvents(url: string) {
          const response = await fetch(`${BASE_URL}/${url}`);
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}

export async function UpdateEvent(url: string, data: any) {
          const response = await fetch(`${BASE_URL}/${url}`, {
                    method: 'PUT',
                    headers: {
                              'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
          });
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}

export async function LogicalDeleteEvent(_id: string) {
          const response = await fetch(`${BASE_URL}/events/${_id}`, {
            method: 'PUT', 
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ isDeleted: true }), 
          });
        
          if (!response.ok) throw new Error(response.statusText);
          return await response.json();
        }


export async function DeleteEventPhisically(_id: string) {
          const response = await fetch(`${BASE_URL}/events/${_id}`, {
            method: 'DELETE',
          });
        
          if (!response.ok) throw new Error(response.statusText);
          return await response.json();
        }
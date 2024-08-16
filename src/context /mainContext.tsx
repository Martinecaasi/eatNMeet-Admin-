import { createContext, useState, useEffect } from 'react';
import { user } from '../types/User';

export const MainContext = createContext({});

export default function MainContextProvider({children}:any){
function userRegister(newUser:{id:any;lastname:any;firstname:any;email:any;password:any;birthdate:any;image:any;phoneNumber:any;allergies:any;kosher:any;address:any;}){
    const { id ,lastname,firstname,email,password,bithdate,image,phoneNumber,allergies,kosher,address}=newUser;

    const isValidId=(id:number| undefined)=>{
          if(id&& typeof id==='number'){
                    return id>0&& id<=9;
          }
          return false;
    };
    const isValidLastName=(lastname:string|undefined)=>{
          if(lastname && typeof lastname==='string'){
                    return lastname.trim().length>0&&lastname.trim().length<=50&&/^[a-zA-Z]+$/.test(lastname);
          }
          return false;
    };
    const isValidFirstName=(firstname:string|undefined)=>{
          if(firstname && typeof firstname==='string'){
                    return firstname.trim().length>0&&firstname.trim().length<=50&&/^[a-zA-Z]+$/.test(firstname);
          }
          return false;
    };

}

          return(
                    <MainContext.Provider value={{userRegister,}}>
                    {children}
                    </MainContext.Provider>
          );
}
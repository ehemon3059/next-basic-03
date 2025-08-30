"use client";
import { useEffect, useState } from "react";

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
};

export default function UsersClient(){
    const [users, setUsers] = useState<User[]>([]);
     const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchUsers(){

            

            try{
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if(!response.ok){
                    throw new Error("Failed to fetch users");
                }
                const data = await response.json();
                setUsers(data);
                
            }catch(err){
                if(err instanceof Error){
                    setError(err.message);
                }else{
                    setError("An unknown error occurred");
                }
            } finally{
                setLoading(false);
            }
        }

        fetchUsers();
    }, [])
    
    if(loading){
         
        return <div className="p-4 text-center text-white">Loading users...</div>;
    };
    if(error){
        return <div className="p-4 text-center text-red-600">Error: {error}</div>;
    };

    return (
        <ul className="p-4 space-y-4 mt-16">
            {users.map(user => (
                <li key={user.id} className="p-4 border rounded shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-lg font-semibold text-gray-800"> Name: {user.name}</h3>
                    <p className="text-gray-600">User Name: {user.username}</p>
                    <p className="text-gray-600">Email: {user.email}</p>
                    <p className="text-gray-600">Phone: {user.phone}</p>
                </li>
            ))}

        </ul>
    );

}
import { resolve } from "path";

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
};

export default async function UserServer(){

      await new Promise((resolve) => setTimeout(resolve, 2000));

    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users: User[] = await response.json();
    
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
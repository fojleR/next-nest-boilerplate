// src/app/users/page.tsx - Server Component
import { userService, User } from '@/services/userService';

// Fetch data on the server
async function getUsers(): Promise<User[]> {
    try {
        // We use the service to abstract the API logic
        const users = await userService.getAllUsers();
        return users;
    } catch (error) {
        console.error("Failed to fetch users:", error);
        // In a real app, you might throw an error or handle it differently
        return [];
    }
}

export default async function UsersPage() {
    const users = await getUsers();

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">User Directory</h1>

            {users.length === 0 ? (
                <p>No users found. Check your NestJS API is running and connected.</p>
            ) : (
                <ul className="space-y-4">
                    {users.map((user) => (
                        <li key={user.id} className="p-4 border rounded-lg shadow-sm">
                            <p className="font-semibold">{user.name || 'N/A'}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
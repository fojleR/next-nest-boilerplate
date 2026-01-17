// src/app/protected/page.tsx - Client Component
'use client';

import { useEffect, useState } from 'react';
import httpClient from '@/lib/httpClient';

export default function ProtectedPage() {
    const [data, setData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await httpClient.get('/protected/data');
                setData(response.data);
            } catch (err: any) {
                // This will catch the 401 error if the key is wrong or missing
                setError(err.message || 'Failed to fetch protected data. Key may be invalid.');
            }
        };

        // Check if the key exists before trying to fetch
        if (localStorage.getItem('APP_API_KEY')) {
            fetchData();
        } else {
            setError('No API Key found. Please log in first.');
        }
    }, []);

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Protected API Data</h1>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
                    <strong className="font-bold">Error:</strong>
                    <span className="block sm:inline"> {error}</span>
                </div>
            )}

            {data && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative">
                    <p className="font-bold">Status: Success!</p>
                    <pre className="mt-2 p-2 bg-green-50 rounded text-sm">{JSON.stringify(data, null, 2)}</pre>
                </div>
            )}
        </div>
    );
}
import React from 'react';

const DashboardDemoPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <h1 className="text-4xl font-bold text-gray-800 mb-6">Dashboard Demo</h1>
            <p className="text-lg text-gray-600 mb-8">
                This is a placeholder for your dashboard content.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-700 mb-3">Widget 1</h2>
                    <p className="text-gray-500">Some interesting data or chart here.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-700 mb-3">Widget 2</h2>
                    <p className="text-gray-500">Another piece of important information.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-700 mb-3">Widget 3</h2>
                    <p className="text-gray-500">Key performance indicator.</p>
                </div>
            </div>
            <button className="mt-10 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
                Explore More
            </button>
        </div>
    );
};

export default DashboardDemoPage;
import React from 'react';

const LoadingScreen = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-primary">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-accent mb-4"></div>
        <h2 className="text-white text-xl font-medium">GoalPortal</h2>
        <p className="text-gray-400 text-sm mt-2">Loading enterprise portal...</p>
    </div>
);

export default LoadingScreen;

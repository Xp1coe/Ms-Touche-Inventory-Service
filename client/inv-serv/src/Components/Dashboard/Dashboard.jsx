import React from 'react';
import Nav from './Nav';

const Dashboard = () => {
    return (
        <>
            <Nav />
            {/* Other content of the dashboard goes here */}
            <div className="fixed bottom-4 right-4">
                <button className="bg-blue-500 text-white rounded-sm p-4">
                    +
                </button>
            </div>
        </>
    );
};

export default Dashboard;

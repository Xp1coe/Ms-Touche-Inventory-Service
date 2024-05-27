import React, { useState } from 'react';
import { Link , useNavigate} from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        // Here you would typically handle authentication (e.g., make an API call)
        if (email === 'idrispadiwala@gmail.com' && password === 'idris123') {
            console.log('Email:', email);
            console.log('Password:', password);
            // Redirect to the dashboard
            navigate('/dashboard');
        } else {
            alert('Invalid credentials');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-700">
            <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded shadow-md">
                <h1 className="text-2xl font-bold text-center text-white">MS Touche Inventory Service</h1>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-1">
                        <label htmlFor="email" className="block text-sm font-medium text-white">Email:</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="password" className="block text-sm font-medium text-white">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                        <button
                            type="submit"
                            className="w-full px-4 py-2 font-bold text-white bg-blue-500 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            Login
                        </button>
                    <div className='flex justify-between text-white'>
                        <Link to="/passreset" ><p className='hover:text-blue-700'>Forgot Password</p></Link>
                        <Link to="/register" ><p className='hover:text-blue-700'>New User Register</p></Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;

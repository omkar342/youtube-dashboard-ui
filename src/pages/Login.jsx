import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaYoutube } from 'react-icons/fa';

const Login = () => {
    const { login, token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (token) {
            navigate('/');
        }
    }, [token, navigate]);

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-dark-900">
            <div className="p-8 bg-dark-800 rounded-lg shadow-lg text-center border border-dark-700">
                <FaYoutube className="text-red-600 text-6xl mx-auto mb-4" />
                <h1 className="text-2xl font-bold mb-6 text-white">YouTube Companion Dashboard</h1>
                <p className="mb-6 text-gray-400">Manage your videos, comments, and notes in one place.</p>
                <button 
                    onClick={() => login()}
                    className="bg-primary text-white px-6 py-2 rounded-md hover:bg-orange-700 transition duration-300 font-medium"
                >
                    Sign in with Google
                </button>
            </div>
        </div>
    );
};

export default Login;

import React, { createContext, useContext, useState, useEffect } from 'react';
import { googleLogout, useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    // Login function
    const login = useGoogleLogin({
        onSuccess: (codeResponse) => {
            setToken(codeResponse.access_token);
            localStorage.setItem('yt_access_token', codeResponse.access_token);
            fetchProfile(codeResponse.access_token);
        },
        onError: (error) => console.log('Login Failed:', error),
        scope: 'https://www.googleapis.com/auth/youtube.force-ssl' 
        // Note: youtube.force-ssl is powerful. For basic things, youtube.readonly or youtube.upload might differ.
        // Requirement involves updating video, so we need write access.
    });

    const logout = () => {
        googleLogout();
        setUser(null);
        setToken(null);
        localStorage.removeItem('yt_access_token');
    };

    const fetchProfile = async (accessToken) => {
        try {
            const res = await axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${accessToken}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    Accept: 'application/json'
                }
            });
            setUser(res.data);
        } catch (err) {
            console.log(err);
            // If token is invalid, logout
            logout();
        }
    };

    useEffect(() => {
        const storedToken = localStorage.getItem('yt_access_token');
        if (storedToken) {
            setToken(storedToken);
            fetchProfile(storedToken);
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

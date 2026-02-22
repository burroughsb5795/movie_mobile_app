import React, {createContext, useContext, useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

const AuthContext = createContext();

export const AuthProvider = ({ children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuthStatus();
    }, []);
    const checkAuthStatus = async () => {
        try {
            const sessionId = await AsyncStorage.getItem('tmdb_session_id');
            if (sessionId) {
                setUser({sessionId});
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    const login = async (sessionId) => {
        await AsyncStorage.setItem('tmdb_session_id', sessionId);
        setUser({sessionId});
    };

    const logout = async () => {
        await AsyncStorage.removeItem('tmdb_session_id');
        setUser(null);
    };
    return (
        <AuthContext.Provider value = {{user, login, logout, loading}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used with a valid context');
    }
    return context;
};
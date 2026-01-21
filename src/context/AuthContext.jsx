import { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { userService } from '../services/userService';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for persisted session
        const storedUser = localStorage.getItem('plant_nursery_current_user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error('Error parsing stored session:', error);
                localStorage.removeItem('plant_nursery_current_user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const validatedUser = await userService.validateCredentials(email, password);
            setUser(validatedUser);
            localStorage.setItem('plant_nursery_current_user', JSON.stringify(validatedUser));
            return validatedUser;
        } catch (error) {
            throw error;
        }
    };

    const signup = async (userData) => {
        try {
            const newUser = await userService.createUser(userData);
            // Auto login after signup
            // Remove password for session state if it was returned
            // eslint-disable-next-line no-unused-vars
            const { password, ...userSession } = newUser;
            setUser(userSession);
            localStorage.setItem('plant_nursery_current_user', JSON.stringify(userSession));
            return userSession;
        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('plant_nursery_current_user');
    };

    const value = {
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: !!user
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

AuthProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

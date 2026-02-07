import React, { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api';
import { User, LoginCredentials, RegisterData, AuthContextType } from '../types';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Verificar si hay sesión guardada al iniciar
    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            const storedToken = await AsyncStorage.getItem('auth_token');
            const storedUser = await AsyncStorage.getItem('user_data');

            if (storedToken && storedUser) {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (credentials: LoginCredentials) => {
        try {
            const response = await api.post('/auth/login', credentials);
            const { token: authToken, user: userData } = response.data;

            // Guardar en AsyncStorage
            await AsyncStorage.setItem('auth_token', authToken);
            await AsyncStorage.setItem('user_data', JSON.stringify(userData));

            // Actualizar estado
            setToken(authToken);
            setUser(userData);

            return response.data;
        } catch (error: any) {
            throw new Error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                'Error al iniciar sesión'
            );
        }
    };

    const register = async (data: RegisterData) => {
        try {
            const response = await api.post('/auth/register', data);
            const { token: authToken, user: userData } = response.data;

            await AsyncStorage.setItem('auth_token', authToken);
            await AsyncStorage.setItem('user_data', JSON.stringify(userData));

            setToken(authToken);
            setUser(userData);

            return response.data;
        } catch (error: any) {
            throw new Error(
                error.response?.data?.message ||
                'Error al registrarse'
            );
        }
    };

    const logout = async () => {
        try {
            if (token) {
                await api.post('/auth/logout');
            }
        } catch (error) {
            console.error('Error logging out:', error);
        } finally {
            // Limpiar almacenamiento
            await AsyncStorage.removeItem('auth_token');
            await AsyncStorage.removeItem('user_data');

            // Limpiar estado
            setToken(null);
            setUser(null);
        }
    };

    const updateUser = (updatedUser: User) => {
        setUser(updatedUser);
        AsyncStorage.setItem('user_data', JSON.stringify(updatedUser));
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isLoading,
                login,
                register,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Hook personalizado para usar el contexto
export const useAuth = () => {
    const context = React.useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
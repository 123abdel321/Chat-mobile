import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import ChatListScreen from '../screens/Chat/ChatListScreen';
import LoadingScreen from '../screens/LoadingScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import ChatScreen from '../screens/Chat/ChatScreen';
import CreateChatScreen from '../screens/Chat/CreateChatScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <LoadingScreen />;
    }

    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                    animation: 'fade',
                }}
            >
                {!user ? (
                    // Rutas para usuarios no autenticados
                    <>
                        <Stack.Screen
                            name="Login"
                            component={LoginScreen}
                            options={{ title: 'Iniciar Sesión' }}
                        />
                        <Stack.Screen
                            name="Register"
                            component={RegisterScreen}
                            options={{ title: 'Registro' }}
                        />
                    </>
                ) : (
                    // Rutas para usuarios autenticados
                    <>
                        <Stack.Screen
                            name="ChatList"
                            component={ChatListScreen}
                            options={{ title: 'Chats' }}
                        />
                        <Stack.Screen
                            name="ChatScreen"
                            component={ChatScreen}
                            options={{ title: 'Chat' }}
                        />
                        <Stack.Screen
                            name="CreateChat"
                            component={CreateChatScreen}
                            options={{ title: 'Nuevo Chat' }}
                        />
                        <Stack.Screen
                            name="Profile"
                            component={ProfileScreen}
                            options={{ title: 'Perfil' }}
                        />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
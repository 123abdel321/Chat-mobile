import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Button } from 'react-native-paper';
import { useAuth } from '../../context/AuthContext';

export default function ProfileScreen({ navigation }: any) {
    const { user, logout } = useAuth();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Perfil</Text>
            <Text>Email: {user?.email}</Text>
            <Button mode="contained" onPress={() => navigation.goBack()}>
                Volver
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
});
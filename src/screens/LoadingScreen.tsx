import React from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';

export default function LoadingScreen() {
    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#2196f3" />
            <Text style={styles.text}>Cargando aplicación...</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
    },
    text: {
        marginTop: 16,
        fontSize: 16,
        color: '#666',
    },
});
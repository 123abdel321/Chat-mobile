import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Button } from 'react-native-paper';

export default function ChatScreen({ navigation, route }: any) {
    const { chatId } = route.params || {};

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Chat ID: {chatId}</Text>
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
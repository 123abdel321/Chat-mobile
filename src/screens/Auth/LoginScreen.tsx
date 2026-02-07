import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Alert,
    Image,
    TouchableOpacity,
} from 'react-native';
import { TextInput, Button, Text, Card, ActivityIndicator } from 'react-native-paper';
import { useAuth } from '../../context/AuthContext';

interface LoginScreenProps {
    navigation: any;
}

export default function LoginScreen({ navigation }: LoginScreenProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { login } = useAuth();

    const validateForm = () => {
        if (!email.trim()) {
            Alert.alert('Error', 'Por favor ingresa tu email');
            return false;
        }

        if (!password.trim()) {
            Alert.alert('Error', 'Por favor ingresa tu contraseña');
            return false;
        }

        // Validación básica de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert('Error', 'Por favor ingresa un email válido');
            return false;
        }

        return true;
    };

    const handleLogin = async () => {
        if (!validateForm()) return;

        setLoading(true);
        try {
            await login({ email, password });
            // La navegación se manejará automáticamente por el cambio de estado
        } catch (error: any) {
            Alert.alert(
                'Error de autenticación',
                error.message || 'Credenciales incorrectas. Por favor verifica tus datos.'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleForgotPassword = () => {
        Alert.alert(
            'Recuperar contraseña',
            'Esta función estará disponible pronto. Contacta al administrador.'
        );
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.logoContainer}>
                    <Text style={styles.logoText}>💬</Text>
                    <Text style={styles.appName}>Chat App</Text>
                    <Text style={styles.appSubtitle}>Conecta con tus amigos</Text>
                </View>

                <Card style={styles.card} elevation={4}>
                    <Card.Content>
                        <Text style={styles.title}>Iniciar Sesión</Text>
                        <Text style={styles.subtitle}>
                            Ingresa tus credenciales para continuar
                        </Text>

                        <TextInput
                            label="Email"
                            value={email}
                            onChangeText={setEmail}
                            style={styles.input}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            disabled={loading}
                            left={<TextInput.Icon icon="email" />}
                            mode="outlined"
                        />

                        <TextInput
                            label="Contraseña"
                            value={password}
                            onChangeText={setPassword}
                            style={styles.input}
                            secureTextEntry={!showPassword}
                            disabled={loading}
                            left={<TextInput.Icon icon="lock" />}
                            right={
                                <TextInput.Icon
                                    icon={showPassword ? "eye-off" : "eye"}
                                    onPress={() => setShowPassword(!showPassword)}
                                />
                            }
                            mode="outlined"
                        />

                        <TouchableOpacity
                            onPress={handleForgotPassword}
                            style={styles.forgotPasswordContainer}
                        >
                            <Text style={styles.forgotPasswordText}>
                                ¿Olvidaste tu contraseña?
                            </Text>
                        </TouchableOpacity>

                        <Button
                            mode="contained"
                            onPress={handleLogin}
                            loading={loading}
                            disabled={loading}
                            style={styles.loginButton}
                            contentStyle={styles.loginButtonContent}
                            icon="login"
                        >
                            {loading ? 'Ingresando...' : 'Ingresar'}
                        </Button>

                        <View style={styles.dividerContainer}>
                            <View style={styles.divider} />
                            <Text style={styles.dividerText}>o</Text>
                            <View style={styles.divider} />
                        </View>

                        <Button
                            mode="outlined"
                            onPress={() => navigation.navigate('Register')}
                            disabled={loading}
                            style={styles.registerButton}
                            contentStyle={styles.registerButtonContent}
                            icon="account-plus"
                        >
                            Crear nueva cuenta
                        </Button>

                        <View style={styles.termsContainer}>
                            <Text style={styles.termsText}>
                                Al ingresar, aceptas nuestros{' '}
                                <Text style={styles.termsLink}>Términos de servicio</Text>{' '}
                                y{' '}
                                <Text style={styles.termsLink}>Política de privacidad</Text>
                            </Text>
                        </View>
                    </Card.Content>
                </Card>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        ¿Problemas para ingresar?{' '}
                        <Text style={styles.footerLink}>Contactar soporte</Text>
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    scrollContainer: {
        flexGrow: 1,
        padding: 20,
        justifyContent: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoText: {
        fontSize: 60,
        marginBottom: 10,
    },
    appName: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#2196f3',
        marginBottom: 5,
    },
    appSubtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 24,
        textAlign: 'center',
    },
    input: {
        marginBottom: 16,
        backgroundColor: '#fff',
    },
    forgotPasswordContainer: {
        alignSelf: 'flex-end',
        marginBottom: 20,
    },
    forgotPasswordText: {
        color: '#2196f3',
        fontSize: 14,
    },
    loginButton: {
        backgroundColor: '#2196f3',
        borderRadius: 8,
        marginBottom: 16,
    },
    loginButtonContent: {
        height: 48,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: '#e0e0e0',
    },
    dividerText: {
        marginHorizontal: 16,
        color: '#666',
        fontSize: 14,
    },
    registerButton: {
        borderColor: '#2196f3',
        borderRadius: 8,
        borderWidth: 2,
    },
    registerButtonContent: {
        height: 48,
    },
    termsContainer: {
        marginTop: 24,
        paddingHorizontal: 8,
    },
    termsText: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
        lineHeight: 16,
    },
    termsLink: {
        color: '#2196f3',
        fontWeight: '500',
    },
    footer: {
        marginTop: 30,
        paddingHorizontal: 20,
    },
    footerText: {
        fontSize: 13,
        color: '#666',
        textAlign: 'center',
    },
    footerLink: {
        color: '#2196f3',
        fontWeight: '500',
    },
});
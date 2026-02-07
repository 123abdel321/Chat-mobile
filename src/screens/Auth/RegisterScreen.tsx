import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Alert,
    TouchableOpacity,
} from 'react-native';
import { TextInput, Button, Text, Card } from 'react-native-paper';
import { useAuth } from '../../context/AuthContext';

interface RegisterScreenProps {
    navigation: any;
}

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { register } = useAuth();

    const handleChange = (field: keyof typeof formData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const validateForm = () => {
        const { name, email, phone, password, password_confirmation } = formData;

        if (!name.trim()) {
            Alert.alert('Error', 'Por favor ingresa tu nombre completo');
            return false;
        }

        if (!email.trim()) {
            Alert.alert('Error', 'Por favor ingresa tu email');
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert('Error', 'Por favor ingresa un email válido');
            return false;
        }

        if (!phone.trim()) {
            Alert.alert('Error', 'Por favor ingresa tu número de teléfono');
            return false;
        }

        if (password.length < 8) {
            Alert.alert('Error', 'La contraseña debe tener al menos 8 caracteres');
            return false;
        }

        if (password !== password_confirmation) {
            Alert.alert('Error', 'Las contraseñas no coinciden');
            return false;
        }

        return true;
    };

    const handleRegister = async () => {
        if (!validateForm()) return;

        setLoading(true);
        try {
            await register(formData);
            Alert.alert(
                '¡Registro exitoso!',
                'Tu cuenta ha sido creada correctamente.',
                [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
            );
        } catch (error: any) {
            Alert.alert(
                'Error en el registro',
                error.message || 'Ha ocurrido un error al crear tu cuenta. Inténtalo nuevamente.'
            );
        } finally {
            setLoading(false);
        }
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
                <Card style={styles.card} elevation={4}>
                    <Card.Content>
                        <Text style={styles.title}>Crear Cuenta</Text>
                        <Text style={styles.subtitle}>
                            Regístrate para comenzar a chatear
                        </Text>

                        <TextInput
                            label="Nombre completo"
                            value={formData.name}
                            onChangeText={(value) => handleChange('name', value)}
                            style={styles.input}
                            autoCapitalize="words"
                            disabled={loading}
                            left={<TextInput.Icon icon="account" />}
                            mode="outlined"
                        />

                        <TextInput
                            label="Email"
                            value={formData.email}
                            onChangeText={(value) => handleChange('email', value)}
                            style={styles.input}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            disabled={loading}
                            left={<TextInput.Icon icon="email" />}
                            mode="outlined"
                        />

                        <TextInput
                            label="Teléfono"
                            value={formData.phone}
                            onChangeText={(value) => handleChange('phone', value)}
                            style={styles.input}
                            keyboardType="phone-pad"
                            disabled={loading}
                            left={<TextInput.Icon icon="phone" />}
                            mode="outlined"
                        />

                        <TextInput
                            label="Contraseña"
                            value={formData.password}
                            onChangeText={(value) => handleChange('password', value)}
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

                        <TextInput
                            label="Confirmar contraseña"
                            value={formData.password_confirmation}
                            onChangeText={(value) => handleChange('password_confirmation', value)}
                            style={styles.input}
                            secureTextEntry={!showConfirmPassword}
                            disabled={loading}
                            left={<TextInput.Icon icon="lock-check" />}
                            right={
                                <TextInput.Icon
                                    icon={showConfirmPassword ? "eye-off" : "eye"}
                                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                />
                            }
                            mode="outlined"
                        />

                        <Button
                            mode="contained"
                            onPress={handleRegister}
                            loading={loading}
                            disabled={loading}
                            style={styles.registerButton}
                            contentStyle={styles.registerButtonContent}
                            icon="account-plus"
                        >
                            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
                        </Button>

                        <View style={styles.dividerContainer}>
                            <View style={styles.divider} />
                            <Text style={styles.dividerText}>¿Ya tienes cuenta?</Text>
                            <View style={styles.divider} />
                        </View>

                        <Button
                            mode="outlined"
                            onPress={() => navigation.navigate('Login')}
                            disabled={loading}
                            style={styles.loginButton}
                            contentStyle={styles.loginButtonContent}
                            icon="login"
                        >
                            Iniciar sesión
                        </Button>

                        <View style={styles.termsContainer}>
                            <Text style={styles.termsText}>
                                Al registrarte, aceptas nuestros{' '}
                                <Text style={styles.termsLink}>Términos de servicio</Text>{' '}
                                y{' '}
                                <Text style={styles.termsLink}>Política de privacidad</Text>
                            </Text>
                        </View>
                    </Card.Content>
                </Card>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Tu información está segura con nosotros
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
    registerButton: {
        backgroundColor: '#4caf50',
        borderRadius: 8,
        marginTop: 8,
        marginBottom: 16,
    },
    registerButtonContent: {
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
    loginButton: {
        borderColor: '#2196f3',
        borderRadius: 8,
        borderWidth: 2,
    },
    loginButtonContent: {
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
        color: '#4caf50',
        textAlign: 'center',
        fontWeight: '500',
    },
});
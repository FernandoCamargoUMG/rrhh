import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colaboradorRepository } from '../../../core/infrastructure/repositories';

export default function RegisterColaboradorScreen({ route }: any) {
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const colaborador = route?.params?.colaborador;
    
    const [formData, setFormData] = useState({
        nombre_completo: colaborador?.nombre_completo || '',
        edad: colaborador?.edad?.toString() || '',
        telefono: colaborador?.telefono || '',
        email: colaborador?.email || '',
    });

    const handleSubmit = async () => {
        // Validaciones
        if (!formData.nombre_completo || !formData.edad || !formData.telefono || !formData.email) {
            Alert.alert('Error', 'Por favor completa todos los campos');
            return;
        }

        const edad = parseInt(formData.edad);
        if (isNaN(edad) || edad < 18 || edad > 100) {
            Alert.alert('Error', 'La edad debe ser un número entre 18 y 100');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            Alert.alert('Error', 'Por favor ingresa un email válido');
            return;
        }

        setIsLoading(true);
        try {
            if (colaborador) {
                // Editar
                await colaboradorRepository.update(colaborador.id, {
                    ...formData,
                    edad: parseInt(formData.edad),
                    empresa_id: colaborador.empresa_id,
                });
                Alert.alert('Éxito', 'Colaborador actualizado correctamente', [
                    { text: 'OK', onPress: () => navigation.goBack() },
                ]);
            } else {
                // Crear
                await colaboradorRepository.create({
                    ...formData,
                    edad: parseInt(formData.edad),
                    empresa_id: 1, // Temporal, se asociará desde el web
                });
                Alert.alert('Éxito', 'Colaborador registrado correctamente', [
                    { text: 'OK', onPress: () => navigation.goBack() },
                ]);
            }
        } catch (error: any) {
            Alert.alert(
                'Error',
                error.response?.data?.message || `No se pudo ${colaborador ? 'actualizar' : 'registrar'} el colaborador`
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>← Atrás</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {colaborador ? 'Editar Colaborador' : 'Registrar Colaborador'}
                </Text>
            </View>

            <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
                <Text style={styles.label}>Nombre Completo</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Escribe tu nombre completo"
                    placeholderTextColor="#666"
                    value={formData.nombre_completo}
                    onChangeText={(text) => setFormData({ ...formData, nombre_completo: text })}
                    editable={!isLoading}
                />

                <Text style={styles.label}>Edad</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Registra tu edad real"
                    placeholderTextColor="#666"
                    value={formData.edad}
                    onChangeText={(text) => setFormData({ ...formData, edad: text })}
                    keyboardType="numeric"
                    editable={!isLoading}
                />

                <Text style={styles.label}>Teléfono</Text>
                <TextInput
                    style={styles.input}
                    placeholder="+502 1234 5678"
                    placeholderTextColor="#666"
                    value={formData.telefono}
                    onChangeText={(text) => setFormData({ ...formData, telefono: text })}
                    keyboardType="phone-pad"
                    editable={!isLoading}
                />

                <Text style={styles.label}>Correo Electrónico</Text>
                <TextInput
                    style={styles.input}
                    placeholder="correo@ejemplo.com"
                    placeholderTextColor="#666"
                    value={formData.email}
                    onChangeText={(text) => setFormData({ ...formData, email: text })}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    editable={!isLoading}
                />

                <TouchableOpacity
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    onPress={handleSubmit}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>
                            {colaborador ? 'Actualizar Colaborador' : 'Registrar Colaborador'}
                        </Text>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    header: {
        padding: 20,
        paddingTop: 60,
        backgroundColor: '#141414',
        borderBottomWidth: 1,
        borderBottomColor: '#2a2a2a',
    },
    backButton: {
        marginBottom: 12,
    },
    backText: {
        color: '#0ea5e9',
        fontSize: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#e5e5e5',
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        padding: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#e5e5e5',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#141414',
        borderWidth: 1,
        borderColor: '#2a2a2a',
        borderRadius: 8,
        padding: 16,
        fontSize: 16,
        color: '#e5e5e5',
        marginBottom: 20,
    },
    infoBox: {
        backgroundColor: '#1a2332',
        borderLeftWidth: 4,
        borderLeftColor: '#0ea5e9',
        borderRadius: 8,
        padding: 16,
        marginBottom: 20,
    },
    infoText: {
        fontSize: 14,
        color: '#94a3b8',
        lineHeight: 20,
    },
    button: {
        backgroundColor: '#0ea5e9',
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
        marginTop: 12,
        marginBottom: 40,
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

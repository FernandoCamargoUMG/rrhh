import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    RefreshControl,
    Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../../shared/context/AuthContext';
import { colaboradorRepository } from '../../../core/infrastructure/repositories';
import type { Colaborador } from '../../../core/domain/entities';

export default function HomeScreen() {
    const [colaboradores, setColaboradores] = useState<Colaborador[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const navigation = useNavigation<any>();
    const { user, logout } = useAuth();

    useEffect(() => {
        loadColaboradores();
    }, []);

    const loadColaboradores = async () => {
        try {
            const data = await colaboradorRepository.getAll();
            setColaboradores(data);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar los colaboradores');
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    };

    const handleRefresh = () => {
        setIsRefreshing(true);
        loadColaboradores();
    };

    const handleLogout = () => {
        Alert.alert('Cerrar Sesión', '¿Estás seguro que deseas salir?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Salir',
                style: 'destructive',
                onPress: logout,
            },
        ]);
    };

    const handleDelete = (id: number, nombre: string) => {
        Alert.alert(
            'Confirmar eliminación',
            `¿Estás seguro de eliminar a ${nombre}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await colaboradorRepository.delete(id);
                            loadColaboradores();
                            Alert.alert('Éxito', 'Colaborador eliminado correctamente');
                        } catch (error) {
                            Alert.alert('Error', 'No se pudo eliminar el colaborador');
                        }
                    },
                },
            ]
        );
    };

    const renderColaborador = ({ item }: { item: Colaborador }) => (
        <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.nombre_completo}</Text>
            <View style={styles.cardInfo}>
                <Text style={styles.cardLabel}>Edad:</Text>
                <Text style={styles.cardValue}>{item.edad} años</Text>
            </View>
            <View style={styles.cardInfo}>
                <Text style={styles.cardLabel}>Email:</Text>
                <Text style={styles.cardValue}>{item.email}</Text>
            </View>
            <View style={styles.cardInfo}>
                <Text style={styles.cardLabel}>Teléfono:</Text>
                <Text style={styles.cardValue}>{item.telefono}</Text>
            </View>
            <View style={styles.cardActions}>
                <TouchableOpacity
                    onPress={() => navigation.navigate('RegisterColaborador' as never, { colaborador: item } as never)}
                    style={styles.actionButton}
                >
                    <MaterialIcons name="edit" size={20} color="#4CAF50" />
                    <Text style={styles.actionText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => handleDelete(item.id, item.nombre_completo)}
                    style={[styles.actionButton, styles.deleteButton]}
                >
                    <MaterialIcons name="delete" size={20} color="#f44336" />
                    <Text style={[styles.actionText, styles.deleteText]}>Eliminar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Registro de colaboradores</Text>
                    <Text style={styles.headerSubtitle}>Bienvenido, {user?.name}</Text>
                </View>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Salir</Text>
                </TouchableOpacity>
            </View>

            {/* Lista */}
            <FlatList
                data={colaboradores}
                renderItem={renderColaborador}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No hay colaboradores registrados</Text>
                    </View>
                }
            />

            {/* Botón flotante */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('RegisterColaborador')}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        paddingTop: 60,
        backgroundColor: '#141414',
        borderBottomWidth: 1,
        borderBottomColor: '#2a2a2a',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#e5e5e5',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#a3a3a3',
        marginTop: 4,
    },
    logoutButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ef4444',
    },
    logoutText: {
        color: '#ef4444',
        fontSize: 14,
        fontWeight: '600',
    },
    list: {
        padding: 16,
    },
    card: {
        backgroundColor: '#141414',
        borderWidth: 1,
        borderColor: '#2a2a2a',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#e5e5e5',
        marginBottom: 12,
    },
    cardActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#2a2a2a',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#1a1a1a',
        borderWidth: 1,
        borderColor: '#2a2a2a',
        flex: 1,
        justifyContent: 'center',
        marginHorizontal: 4,
    },
    deleteButton: {
        backgroundColor: '#1a1414',
        borderColor: '#3a2020',
    },
    actionText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4CAF50',
    },
    deleteText: {
        color: '#f44336',
    },
    cardInfo: {
        flexDirection: 'row',
        marginBottom: 6,
    },
    cardLabel: {
        fontSize: 14,
        color: '#a3a3a3',
        width: 80,
    },
    cardValue: {
        fontSize: 14,
        color: '#e5e5e5',
        flex: 1,
    },
    emptyContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#a3a3a3',
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#0ea5e9',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    fabText: {
        fontSize: 32,
        color: '#fff',
        fontWeight: '300',
    },
});

import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    RefreshControl,
    Alert,
    TextInput,
} from 'react-native';
import {
    Text,
    Card,
    Avatar,
    IconButton,
    ActivityIndicator,
    Searchbar,
    FAB,
    Menu,
    Divider,
} from 'react-native-paper';
import { useAuth } from '../../context/AuthContext';
import { useChats } from '../../hooks/useChats';
import { Chat } from '../../types';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { getPlaceholderAvatar } from '../../utils/placeholderImages';
import 'dayjs/locale/es';

// Configurar dayjs
dayjs.extend(relativeTime);
dayjs.locale('es');

interface ChatListScreenProps {
    navigation: any;
}

export default function ChatListScreen({ navigation }: ChatListScreenProps) {
    const { user, logout } = useAuth();
    const {
        chats,
        loading,
        refreshing,
        refreshChats,
        loadMore,
        hasMore
    } = useChats();

    const [searchQuery, setSearchQuery] = useState('');
    const [menuVisible, setMenuVisible] = useState(false);
    const [searchVisible, setSearchVisible] = useState(false);
    console.log('Chats cargados:', chats);
    const filteredChats = chats.filter(chat => {
        if (!searchQuery.trim()) return true;

        const searchLower = searchQuery.toLowerCase();

        // Buscar por nombre de chat
        if (chat.name?.toLowerCase().includes(searchLower)) return true;

        // Buscar por nombres de participantes
        return chat.participants.some(participant =>
            participant.id !== user?.id &&
            participant.name.toLowerCase().includes(searchLower)
        );
    });

    const getChatTitle = (chat: Chat) => {
        if (chat.name) return chat.name;

        // Para chats privados, mostrar nombre del otro participante
        const otherParticipant = chat.participants.find(p => p.id !== user?.id);
        return otherParticipant?.name || 'Chat sin nombre';
    };

    const getChatAvatar = (chat: Chat) => {
        if (chat.avatar) return { uri: `https://chat.maximoph.co/storage/${chat.avatar}` };

        if (chat.type === 'private') {
            const otherParticipant = chat.participants.find(p => p.id !== user?.id);
            if (otherParticipant?.avatar) {
                return { uri: `https://chat.maximoph.co/storage/${otherParticipant.avatar}` };
            }
        }

        // Usar placeholders
        return getPlaceholderAvatar(chat.type === 'private' ? 'user' : 'group');
    };

    const getLastMessageText = (chat: Chat) => {
        if (!chat.latest_message) return 'No hay mensajes aún';

        const prefix = chat.latest_message.user.id === user?.id ? 'Tú: ' : '';

        switch (chat.latest_message.type) {
            case 'image':
                return `${prefix}📷 Imagen`;
            case 'video':
                return `${prefix}🎥 Video`;
            case 'audio':
                return `${prefix}🎵 Audio`;
            case 'file':
                return `${prefix}📄 Archivo`;
            default:
                return `${prefix}${chat.latest_message.body}`;
        }
    };

    const getUnreadCount = (chat: Chat) => {
        return chat.unread_count || 0;
    };

    const handleChatPress = (chat: Chat) => {
        navigation.navigate('ChatScreen', { chatId: chat.id });
    };

    const handleCreateChat = () => {
        navigation.navigate('CreateChat');
    };

    const handleProfilePress = () => {
        navigation.navigate('Profile');
    };

    const handleLogout = () => {
        Alert.alert(
            'Cerrar sesión',
            '¿Estás seguro de que quieres salir?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Salir',
                    style: 'destructive',
                    onPress: async () => {
                        await logout();
                        navigation.navigate('Login');
                    }
                },
            ]
        );
    };

    const renderChatItem = ({ item }: { item: Chat }) => (
        <TouchableOpacity onPress={() => handleChatPress(item)}>
            <Card style={styles.chatCard} elevation={2}>
                <Card.Content style={styles.chatContent}>
                    <View style={styles.avatarContainer}>
                        <Avatar.Image
                            source={getChatAvatar(item)}
                            size={56}
                            style={styles.avatar}
                        />
                        {item.participants.some(p =>
                            p.id !== user?.id && p.status === 'online'
                        ) && (
                                <View style={styles.onlineIndicator} />
                            )}
                    </View>

                    <View style={styles.chatInfo}>
                        <View style={styles.chatHeader}>
                            <Text style={styles.chatName} numberOfLines={1}>
                                {getChatTitle(item)}
                            </Text>
                            <Text style={styles.chatTime}>
                                {item.latest_message
                                    ? dayjs(item.latest_message.created_at).fromNow()
                                    : ''
                                }
                            </Text>
                        </View>

                        <View style={styles.chatFooter}>
                            <Text
                                style={[
                                    styles.lastMessage,
                                    getUnreadCount(item) > 0 && styles.unreadMessage
                                ]}
                                numberOfLines={1}
                            >
                                {getLastMessageText(item)}
                            </Text>

                            {getUnreadCount(item) > 0 && (
                                <View style={styles.unreadBadge}>
                                    <Text style={styles.unreadText}>
                                        {getUnreadCount(item) > 99 ? '99+' : getUnreadCount(item)}
                                    </Text>
                                </View>
                            )}
                        </View>

                        {item.type === 'group' && (
                            <View style={styles.groupInfo}>
                                <Avatar.Icon
                                    size={16}
                                    icon="account-group"
                                    style={styles.groupIcon}
                                />
                                <Text style={styles.groupCount}>
                                    {item.participants.length} miembros
                                </Text>
                            </View>
                        )}
                    </View>
                </Card.Content>
            </Card>
        </TouchableOpacity>
    );

    const renderHeader = () => (
        <View style={styles.header}>
            <View style={styles.headerTop}>
                <TouchableOpacity
                    style={styles.profileButton}
                    onPress={handleProfilePress}
                >
                    <Avatar.Image
                        source={
                            user?.avatar
                                ? { uri: `https://chat.maximoph.co/storage/${user.avatar}` }
                                : getPlaceholderAvatar('user')
                        }
                        size={40}
                    />
                    <View style={styles.profileInfo}>
                        <Text style={styles.profileName}>{user?.name}</Text>
                        <Text style={styles.profileStatus}>
                            {user?.status === 'online' ? 'En línea' : 'Desconectado'}
                        </Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.headerActions}>
                    <IconButton
                        icon={searchVisible ? "close" : "magnify"}
                        size={24}
                        onPress={() => setSearchVisible(!searchVisible)}
                    />
                    <Menu
                        visible={menuVisible}
                        onDismiss={() => setMenuVisible(false)}
                        anchor={
                            <IconButton
                                icon="dots-vertical"
                                size={24}
                                onPress={() => setMenuVisible(true)}
                            />
                        }
                    >
                        <Menu.Item
                            onPress={() => {
                                setMenuVisible(false);
                                navigation.navigate('Contacts');
                            }}
                            title="Contactos"
                            leadingIcon="account-multiple"
                        />
                        <Menu.Item
                            onPress={() => {
                                setMenuVisible(false);
                                navigation.navigate('Settings');
                            }}
                            title="Configuración"
                            leadingIcon="cog"
                        />
                        <Divider />
                        <Menu.Item
                            onPress={() => {
                                setMenuVisible(false);
                                handleLogout();
                            }}
                            title="Cerrar sesión"
                            leadingIcon="logout"
                            titleStyle={{ color: '#f44336' }}
                        />
                    </Menu>
                </View>
            </View>

            {searchVisible && (
                <Searchbar
                    placeholder="Buscar chats o contactos..."
                    onChangeText={setSearchQuery}
                    value={searchQuery}
                    style={styles.searchBar}
                    iconColor="#2196f3"
                />
            )}

            <Text style={styles.sectionTitle}>
                {searchQuery ? 'Resultados de búsqueda' : 'Tus conversaciones'}
            </Text>
        </View>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyState}>
            <Avatar.Icon
                size={80}
                icon="chat"
                style={styles.emptyIcon}
            />
            <Text style={styles.emptyTitle}>No hay conversaciones</Text>
            <Text style={styles.emptyText}>
                {searchQuery
                    ? 'No se encontraron chats con ese nombre'
                    : 'Empieza una nueva conversación tocando el botón +'
                }
            </Text>
            {!searchQuery && (
                <TouchableOpacity
                    style={styles.emptyButton}
                    onPress={handleCreateChat}
                >
                    <Text style={styles.emptyButtonText}>Crear primer chat</Text>
                </TouchableOpacity>
            )}
        </View>
    );

    const renderFooter = () => {
        if (!hasMore || filteredChats.length === 0) return null;

        return (
            <View style={styles.footer}>
                <ActivityIndicator size="small" color="#2196f3" />
                <Text style={styles.footerText}>Cargando más chats...</Text>
            </View>
        );
    };

    if (loading && !refreshing && chats.length === 0) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#2196f3" />
                <Text style={styles.loadingText}>Cargando chats...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={filteredChats}
                renderItem={renderChatItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={renderEmptyState}
                ListFooterComponent={renderFooter}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={refreshChats}
                        colors={['#2196f3']}
                        tintColor="#2196f3"
                    />
                }
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
            />

            <FAB
                icon="plus"
                style={styles.fab}
                onPress={handleCreateChat}
                color="#fff"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#666',
    },
    listContent: {
        padding: 16,
        paddingBottom: 80,
    },
    header: {
        marginBottom: 16,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    profileButton: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    profileInfo: {
        marginLeft: 12,
    },
    profileName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    profileStatus: {
        fontSize: 14,
        color: '#666',
    },
    headerActions: {
        flexDirection: 'row',
    },
    searchBar: {
        marginBottom: 16,
        elevation: 0,
        backgroundColor: '#fff',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    chatCard: {
        marginBottom: 8,
        backgroundColor: '#fff',
        borderRadius: 12,
    },
    chatContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        position: 'relative',
        marginRight: 16,
    },
    avatar: {
        backgroundColor: '#e3f2fd',
    },
    onlineIndicator: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: '#4caf50',
        borderWidth: 2,
        borderColor: '#fff',
    },
    chatInfo: {
        flex: 1,
    },
    chatHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    chatName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        flex: 1,
        marginRight: 8,
    },
    chatTime: {
        fontSize: 12,
        color: '#999',
    },
    chatFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    lastMessage: {
        fontSize: 14,
        color: '#666',
        flex: 1,
        marginRight: 8,
    },
    unreadMessage: {
        color: '#333',
        fontWeight: '500',
    },
    unreadBadge: {
        backgroundColor: '#2196f3',
        borderRadius: 12,
        minWidth: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 6,
    },
    unreadText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    groupInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    groupIcon: {
        backgroundColor: 'transparent',
        marginRight: 4,
    },
    groupCount: {
        fontSize: 12,
        color: '#999',
    },
    separator: {
        height: 1,
        backgroundColor: '#f0f0f0',
        marginVertical: 4,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyIcon: {
        backgroundColor: '#e3f2fd',
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 22,
    },
    emptyButton: {
        backgroundColor: '#2196f3',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    emptyButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    footerText: {
        marginLeft: 8,
        color: '#666',
        fontSize: 14,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
        backgroundColor: '#2196f3',
    },
});
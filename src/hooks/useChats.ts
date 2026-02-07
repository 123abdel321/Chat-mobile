import { useState, useEffect, useCallback } from 'react';
import api from '../api';
import { Chat } from '../types';
import { Alert } from 'react-native';

export const useChats = () => {
    const [chats, setChats] = useState<Chat[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const fetchChats = useCallback(async (pageNumber = 1, isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const response = await api.get('/chats', {
                params: {
                    page: pageNumber,
                    per_page: 20,
                },
            });

            console.log('response: ', response.data.chats.data);
            const chatsData = response.data.chats.data;

            if (pageNumber === 1) {
                setChats(chatsData);
            } else {
                setChats(prev => [...prev, ...chatsData]);
            }

            setHasMore(chatsData.length > 0);
            setPage(pageNumber);
        } catch (error: any) {
            Alert.alert(
                'Error',
                error.response?.data?.message || 'Error al cargar los chats'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    const refreshChats = () => {
        fetchChats(1, true);
    };

    const loadMore = () => {
        if (!loading && hasMore) {
            fetchChats(page + 1);
        }
    };

    const addChat = (newChat: Chat) => {
        setChats(prev => [newChat, ...prev]);
    };

    const updateChat = (updatedChat: Chat) => {
        setChats(prev =>
            prev.map(chat =>
                chat.id === updatedChat.id ? updatedChat : chat
            )
        );
    };

    const removeChat = (chatId: number) => {
        setChats(prev => prev.filter(chat => chat.id !== chatId));
    };

    useEffect(() => {
        fetchChats(1);
    }, [fetchChats]);

    return {
        chats,
        loading,
        refreshing,
        hasMore,
        refreshChats,
        loadMore,
        addChat,
        updateChat,
        removeChat,
    };
};
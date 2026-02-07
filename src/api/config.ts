export const API_CONFIG = {
    BASE_URL: 'https://chat.maximoph.co/api',
    TIMEOUT: 30000,

    endpoints: {
        auth: {
            login: '/auth/login',
            register: '/auth/register',
            logout: '/auth/logout',
            me: '/auth/me',
            profile: '/auth/profile'
        },
        chats: {
            list: '/chats',
            create: '/chats',
            get: (id: number) => `/chats/${id}`,
            addParticipants: (id: number) => `/chats/${id}/participants`
        },
        messages: {
            list: (chatId: number) => `/chats/${chatId}/messages`,
            send: (chatId: number) => `/chats/${chatId}/messages`,
            read: (chatId: number, messageId: number) =>
                `/chats/${chatId}/messages/${messageId}/read`,
            typing: (chatId: number) => `/chats/${chatId}/typing`,
            delete: (chatId: number, messageId: number) =>
                `/chats/${chatId}/messages/${messageId}`
        },
        users: {
            search: '/search/users'
        }
    }
};
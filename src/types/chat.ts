export interface Chat {
    id: number;
    name: string | null;
    type: 'private' | 'group';
    avatar: string | null;
    created_by: number;
    description: string | null;
    created_at: string;
    updated_at: string;
    latest_message?: Message;
    participants: Participant[];
    unread_count?: number;
}

export interface Participant {
    id: number;
    name: string;
    avatar: string | null;
    status: 'online' | 'offline' | 'away';
    pivot: {
        role: 'admin' | 'member';
        joined_at: string;
        last_read_at: string | null;
    };
}

export interface Message {
    id: number;
    body: string;
    type: 'text' | 'image' | 'video' | 'audio' | 'file';
    created_at: string;
    user: {
        id: number;
        name: string;
        avatar: string | null;
    };
}
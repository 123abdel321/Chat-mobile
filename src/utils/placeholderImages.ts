import { ImageSourcePropType } from 'react-native';

export const getPlaceholderAvatar = (type: 'user' | 'group'): ImageSourcePropType => {
    // Para desarrollo, puedes usar imágenes base64 o colores sólidos
    if (type === 'user') {
        return {
            uri: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRTVGMUZGIi8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjIwIiBmaWxsPSIyMTk2RjMiLz4KPHJlY3QgeD0iMjUiIHk9IjY1IiB3aWR0aD0iNTAiIGhlaWdodD0iMzAiIHJ4PSIxNSIgZmlsbD0iMjE5NkYzIi8+Cjwvc3ZnPgo='
        };
    } else {
        return {
            uri: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRTVGMUZGIiByeD0iMjAiLz4KPGNpcmNsZSBjeD0iMzUiIGN5PSIzNSIgcj0iMTUiIGZpbGw9IjRjYWY1MCIvPgo8Y2lyY2xlIGN4PSI2NSIgY3k9IjM1IiByPSIxNSIgZmlsbD0iRjQ0MzM2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iNjUiIHI9IjE1IiBmaWxsPSIyMTk2RjMiLz4KPC9zdmc+Cg=='
        };
    }
};
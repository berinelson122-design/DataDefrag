export interface GameState {
    score: number;
    gameOver: boolean;
    nextType: DataType;
    addScore: (points: number) => void;
    setGameOver: (status: boolean) => void;
    setNextType: (type: DataType) => void;
    resetGame: () => void;
}

export type DataType = 'BIT' | 'BYTE' | 'KB' | 'MB' | 'GB' | 'TB';

export const DATA_CONFIG: Record<DataType, {
    size: number;
    color: string;
    label: string;
    points: number;
    next: DataType | null;
}> = {
    BIT: { size: 30, color: '#FF003C', label: 'BIT', points: 2, next: 'BYTE' },
    BYTE: { size: 45, color: '#E056FD', label: 'BYTE', points: 4, next: 'KB' },
    KB: { size: 65, color: '#00D1FF', label: 'KB', points: 8, next: 'MB' },
    MB: { size: 90, color: '#00FF94', label: 'MB', points: 16, next: 'GB' },
    GB: { size: 120, color: '#FFEF00', label: 'GB', points: 32, next: 'TB' },
    TB: { size: 160, color: '#FF7A00', label: 'TB', points: 64, next: null },
};

export const INITIAL_TYPES: DataType[] = ['BIT', 'BYTE', 'KB'];

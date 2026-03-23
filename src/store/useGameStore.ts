import { create } from 'zustand'
import { GameState, DataType, INITIAL_TYPES } from '../types/game'

export const useGameStore = create<GameState>((set) => ({
    score: 0,
    gameOver: false,
    nextType: INITIAL_TYPES[Math.floor(Math.random() * INITIAL_TYPES.length)],
    addScore: (points) => set((state) => ({ score: state.score + points })),
    setGameOver: (status) => set({ gameOver: status }),
    setNextType: (type) => set({ nextType: type }),
    resetGame: () => set({
        score: 0,
        gameOver: false,
        nextType: INITIAL_TYPES[Math.floor(Math.random() * INITIAL_TYPES.length)]
    }),
}))
